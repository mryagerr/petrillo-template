# Family Trips & Events 🧳

A simple, public web page for sharing our family's **upcoming** and **past**
trips with friends and family. No logins, no apps to install — just a friendly
page anyone can visit.

Everything is edited on **GitHub** and the site is hosted for free on
**Cloudflare Pages**. There is **no build step** — it's plain HTML, CSS, and
JavaScript.

---

## 🔒 Most important rule: no personal info (PII)

This site is **public on the internet**. Anyone can find it. Please never post:

- Home addresses or exact locations of your house
- Phone numbers or email addresses
- Full birthdays or Social Security numbers
- Children's full names, school names, or daily schedules
- Exact dates you'll be away from home (a hint that a house is empty)

Stick to fun, general info: a city or region, a nickname, a short blurb, and
photos that don't reveal where you live. When in doubt, leave it out.

---

## How to add a trip

1. On GitHub, open **`data/trips.json`**.
2. Click the ✏️ **pencil (Edit)** button.
3. Add a new trip block inside the `"trips": [ ... ]` list. Copy the template
   from [`data/TEMPLATE.md`](data/TEMPLATE.md). A trip looks like this:

   ```json
   {
     "title": "Summer at the Lake",
     "status": "upcoming",
     "startDate": "2026-08-10",
     "endDate": "2026-08-15",
     "location": "Lake Tahoe, CA",
     "description": "A week of swimming, hiking, and s'mores.",
     "images": ["images/lake-cabin.jpg"]
   }
   ```

4. Separate multiple trips with a comma.
5. Scroll down and click **Commit changes**. The site updates automatically in
   a minute or two.

> 💡 Tip: paste your `trips.json` into <https://jsonlint.com> if you want to
> double-check the formatting before committing.

## How to move an "upcoming" trip to "past"

When a trip is over, you don't move anything or delete it — just **change one
word**:

```json
"status": "upcoming"   →   "status": "past"
```

Commit the change and the trip moves from **Upcoming Trips** to **Past Trips**
automatically. (If you leave `status` out, the site sorts by the end date on
its own.)

## How to add photos

1. Open the **`images`** folder on GitHub.
2. **Add file → Upload files**, drag your photos in, and **Commit changes**.
3. Reference them in the trip's `images` list, e.g.
   `"images": ["images/beach.jpg"]`.

See [`images/README.md`](images/README.md) for a photo privacy checklist.

---

## Hosting on Cloudflare Pages (one-time setup)

1. Sign in to the [Cloudflare dashboard](https://dash.cloudflare.com) →
   **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Choose this GitHub repository.
3. Build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave blank)*
   - **Build output directory:** `/` (the repository root)
4. Click **Save and Deploy**.

After that, every time someone commits a change on GitHub, Cloudflare
rebuilds and publishes the site automatically — usually within a minute.

To use a custom domain, open your Pages project → **Custom domains** and
follow the prompts.

---

## Project structure

```
.
├── index.html        # The page
├── styles.css        # Styling (light & dark mode)
├── app.js            # Loads and displays trips (no editing needed)
├── data/
│   ├── trips.json    # ← Family members edit THIS to add/move trips
│   └── TEMPLATE.md   # Copy-paste template + field guide
├── images/           # ← Upload trip photos here
├── _headers          # Cloudflare security headers
└── README.md         # This file
```

Only **`data/trips.json`** and the **`images/`** folder need to be touched to
keep the site up to date. Everything else runs itself.
