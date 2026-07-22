# Trip template — copy this into `trips.json`

All trips live in **`data/trips.json`**. Copy the block below into the
`"trips": [ ... ]` list, then fill in your details. Separate multiple trips
with a comma.

```json
{
  "title": "A short name for the trip",
  "status": "upcoming",
  "startDate": "2026-08-01",
  "endDate": "2026-08-07",
  "location": "General area only — a city or region, never a home address",
  "description": "A friendly sentence or two about the trip.",
  "images": ["images/your-photo.jpg"]
}
```

## Field guide

| Field | Required? | Notes |
|-------|-----------|-------|
| `title` | Yes | Keep it short and public-safe. |
| `status` | Yes | `"upcoming"` or `"past"`. **This is how you move a trip** — change `"upcoming"` to `"past"` when it's over. |
| `startDate` | Recommended | Format `YYYY-MM-DD` (e.g. `2026-08-01`). |
| `endDate` | Optional | Leave out for a single-day event. |
| `location` | Optional | A city/region is fine. **Never** a street address. |
| `description` | Optional | A short blurb. No personal info. |
| `images` | Optional | A list of image paths, e.g. `["images/beach.jpg", "images/sunset.jpg"]`. |

## Tip: automatic sorting

If you leave `status` out entirely, the site will guess based on the dates —
anything with an `endDate` in the past shows under **Past Trips**. Setting
`status` yourself always wins, so it's the reliable way to control where a
trip appears.

## Example of a filled-in `trips.json`

```json
{
  "trips": [
    {
      "title": "Summer at the Lake",
      "status": "upcoming",
      "startDate": "2026-08-10",
      "endDate": "2026-08-15",
      "location": "Lake Tahoe, CA",
      "description": "A week of swimming, hiking, and s'mores with the whole crew.",
      "images": ["images/lake-cabin.jpg"]
    }
  ]
}
```
