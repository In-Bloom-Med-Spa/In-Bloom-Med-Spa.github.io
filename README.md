# In Bloom Aesthetics + Med Spa — inbloommedspa.com

The website for In Bloom Aesthetics + Med Spa, 16637 Fishhawk Blvd, Suite 102, Lithia, FL.
Built with [Astro](https://astro.build) and hosted free on GitHub Pages. Every push to `main` rebuilds and publishes the site automatically (about one minute).

## Where things live (edit these for almost every change)

| To change… | Edit this file |
|---|---|
| Phone, email, address, booking / gift card / tour links, contact form options | `src/data/site.json` |
| Treatments: names, prices, descriptions, FAQs, steps, Square links, photos | `src/data/services.json` |
| Membership plans, prices, perks, join links | `src/data/memberships.json` |
| Team members (add/remove/edit), booking links, photos | `src/data/team.json` |
| Brands shown on the home page | `src/data/brands.json` |
| Colors and fonts | top of `src/styles/global.css` |

Page text that isn't in a data file (About story, Institute, Room Rentals, Dr. Beloso, Gift Cards) is in `src/pages/<page>.astro`.

### Common recipes
- **Change a price:** edit `price` (and the matching `options[].price` / FAQ answer) in `services.json`. The Treatments page, the treatment page and the home page all update.
- **Add a treatment:** copy an entry in `services.json`, change the `slug` (becomes the URL, e.g. `/tixel`). The page, menu, footer and Treatments list are created automatically. Set `"featured": true` to show it in the home page's top row.
- **Add a team member:** copy an entry in `team.json`.
- **Add a photo:** put the image (JPG, ~1600px wide max) in `public/img/`, then set `"image": "/img/name.jpg"` (services) or `"photo": "/img/name.jpg"` (team). For pages, set `src="/img/name.jpg"` on the `<Photo>` tag. Until a photo is added, a soft dandelion placeholder shows (hidden on phones).

## How it works
- Every old WebStarts URL still works (`/about`, `/hydrafacial`, `/treatments`, `/gift_cards`, …) because pages are built as `name.html`.
- New pages: `/team`, `/memberships`, `/contact`, `/thank-you`.
- Contact form is handled by FormSubmit (no account). Messages go to the address in `site.json` → `contactFormEmail`. **The very first submission sends a one-time "Activate" email to that inbox — click it once.**
- SEO: per-page titles/descriptions, local business schema, FAQ schema on treatment pages, sitemap, Open Graph image (`public/img/og.jpg`).

## Run locally
```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```
