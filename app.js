// Family Trips & Events — loads trips from data/trips.json and renders them.
// No build step required. Family members only ever edit data/trips.json + images/.

(function () {
  "use strict";

  const DATA_URL = "data/trips.json";

  // ---- Helpers ---------------------------------------------------------

  // Format a date range like "Aug 1–7, 2026" or "Aug 1, 2026" nicely.
  function formatDates(start, end) {
    const s = parseDate(start);
    const e = parseDate(end);
    if (!s) return "";
    const optsFull = { year: "numeric", month: "short", day: "numeric" };
    if (!e || sameDay(s, e)) {
      return s.toLocaleDateString(undefined, optsFull);
    }
    // Same year & month -> "Aug 1–7, 2026"
    if (s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth()) {
      const monthDay = s.toLocaleDateString(undefined, { month: "short", day: "numeric" });
      return monthDay + "–" + e.getDate() + ", " + e.getFullYear();
    }
    // Same year -> "Aug 28 – Sep 3, 2026"
    if (s.getFullYear() === e.getFullYear()) {
      const a = s.toLocaleDateString(undefined, { month: "short", day: "numeric" });
      const b = e.toLocaleDateString(undefined, { month: "short", day: "numeric" });
      return a + " – " + b + ", " + e.getFullYear();
    }
    return s.toLocaleDateString(undefined, optsFull) + " – " + e.toLocaleDateString(undefined, optsFull);
  }

  function parseDate(value) {
    if (!value) return null;
    // Treat plain YYYY-MM-DD as a local date (avoids timezone off-by-one).
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value).trim());
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }

  function sameDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeImages(trip) {
    if (Array.isArray(trip.images)) return trip.images.filter(Boolean);
    if (typeof trip.image === "string" && trip.image) return [trip.image];
    return [];
  }

  // Decide a trip's category. Explicit "status" wins; otherwise fall back to dates.
  function categoryOf(trip) {
    const status = (trip.status || "").toLowerCase();
    if (status === "past") return "past";
    if (status === "upcoming") return "upcoming";
    const end = parseDate(trip.endDate || trip.startDate);
    if (end) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return end < today ? "past" : "upcoming";
    }
    return "upcoming";
  }

  function sortKey(trip) {
    const d = parseDate(trip.startDate || trip.endDate);
    return d ? d.getTime() : 0;
  }

  // ---- Rendering -------------------------------------------------------

  function cardHtml(trip, category) {
    const images = normalizeImages(trip);
    const title = escapeHtml(trip.title || "Untitled trip");
    const dates = formatDates(trip.startDate, trip.endDate);
    const location = trip.location ? escapeHtml(trip.location) : "";
    const desc = trip.description ? escapeHtml(trip.description) : "";

    let media;
    if (images.length) {
      const src = escapeHtml(images[0]);
      const more = images.length > 1 ? '<span class="thumb-more">+' + (images.length - 1) + " more</span>" : "";
      media =
        '<div class="card-media"><img src="' + src + '" alt="' + title +
        '" loading="lazy" data-images="' + escapeHtml(JSON.stringify(images)) + '" data-index="0" />' + more + "</div>";
    } else {
      media = '<div class="card-media no-image" aria-hidden="true">🗺️</div>';
    }

    const meta = [];
    if (dates) meta.push('<span>📅 ' + escapeHtml(dates) + "</span>");
    if (location) meta.push('<span>📍 ' + location + "</span>");

    const badge = category === "past"
      ? '<span class="badge past">Past trip</span>'
      : '<span class="badge upcoming">Upcoming</span>';

    return (
      '<article class="card">' +
      media +
      '<div class="card-body">' +
      badge +
      '<h3 class="card-title">' + title + "</h3>" +
      (meta.length ? '<div class="card-meta">' + meta.join("") + "</div>" : "") +
      (desc ? '<p class="card-desc">' + desc + "</p>" : "") +
      "</div></article>"
    );
  }

  function render(trips) {
    const groups = { upcoming: [], past: [] };
    trips.forEach(function (t) {
      groups[categoryOf(t)].push(t);
    });

    // Upcoming: soonest first. Past: most recent first.
    groups.upcoming.sort(function (a, b) { return sortKey(a) - sortKey(b); });
    groups.past.sort(function (a, b) { return sortKey(b) - sortKey(a); });

    ["upcoming", "past"].forEach(function (cat) {
      const grid = document.getElementById("grid-" + cat);
      const empty = document.getElementById("empty-" + cat);
      const count = document.querySelector('[data-count="' + cat + '"]');
      count.textContent = groups[cat].length;
      if (groups[cat].length === 0) {
        grid.innerHTML = "";
        empty.hidden = false;
      } else {
        empty.hidden = true;
        grid.innerHTML = groups[cat].map(function (t) { return cardHtml(t, cat); }).join("");
      }
    });
  }

  // ---- Tabs ------------------------------------------------------------

  function initTabs() {
    document.querySelectorAll(".tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        const target = tab.getAttribute("data-tab");
        document.querySelectorAll(".tab").forEach(function (t) {
          t.classList.toggle("is-active", t === tab);
        });
        document.querySelectorAll(".panel").forEach(function (p) {
          const active = p.id === "panel-" + target;
          p.classList.toggle("is-active", active);
          p.hidden = !active;
        });
      });
    });
  }

  // ---- Lightbox --------------------------------------------------------

  function initLightbox() {
    const box = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const close = document.getElementById("lightbox-close");

    document.addEventListener("click", function (e) {
      const target = e.target;
      if (target && target.matches(".card-media img")) {
        img.src = target.getAttribute("src");
        img.alt = target.getAttribute("alt") || "";
        box.hidden = false;
      }
    });
    function hide() { box.hidden = true; img.src = ""; }
    close.addEventListener("click", hide);
    box.addEventListener("click", function (e) { if (e.target === box) hide(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
  }

  // ---- Boot ------------------------------------------------------------

  function boot() {
    initTabs();
    initLightbox();

    fetch(DATA_URL, { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        const trips = Array.isArray(data) ? data : (data && data.trips) || [];
        render(trips);
      })
      .catch(function (err) {
        console.error("Failed to load trips:", err);
        render([]);
        document.getElementById("load-error").hidden = false;
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
