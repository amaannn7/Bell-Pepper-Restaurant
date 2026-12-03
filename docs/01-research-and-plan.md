# Bell Pepper Restaurant: research, design and plan

Prepared 3 Dec 2026. This file records what is verified, where it came from, what still needs the
restaurant's confirmation, and how the shared design system was adapted to Bell Pepper.

## 1. Restaurant information

| Fact | Value | Source | Status |
|---|---|---|---|
| Name (EN) | Bell Pepper Restaurant | Official logo (supplied by client); Google Maps listing title | Verified |
| Name (AR) | مطعم أبراج المدينة لتقديم الوجبات | Official logo | Verified. The Arabic name on the logo is not a translation of "Bell Pepper"; the site uses it as printed. Confirm whether Arabic copy should instead say "بيل بيبر". |
| Google Maps listing | https://www.google.com/maps/place/Bell+Pepper+Restaurant/@24.620095,46.6852799,17z/... (place id 0x3e2f05006c718a0b:0x9b1b62683c1a58ce, /g/11x2gs11mm) | Client brief | Verified |
| Map pin | 24.620095, 46.6852799 | Google Maps listing | Verified |
| District | Al Badiah (البديعة), Shumaisi municipality, Riyadh | OpenStreetMap reverse lookup of the map pin | Verified (district level only) |
| Street address | Not found | - | **Needs confirmation** |
| Phone | +966 53 008 4807 | Owner (3 Dec 2026) | Verified |
| WhatsApp number | +966 53 008 4807 (same number) | Owner (3 Dec 2026) | Verified; ordering is on |
| Opening hours | Every day, 6 AM to midnight | Placeholder chosen at the owner's request | **Placeholder: replace with the real hours** |
| Menu, prices, photos | A photo of the menu board was supplied, but at 224 × 224 px no dish name or price is legible (AI upscaling with Upscayl did not recover the text) | Owner | **Needs a full-resolution photo of the board** |
| Arabic name on the menu board | مطعم بيل بيبر | Owner's menu-board photo (header is legible) | Verified |
| Google rating, reviews | Not readable | - | Optional: add in Admin |
| Instagram / TikTok / Snapchat / Facebook | Not confirmed | - | An Instagram account "@official_bellpepper" titled "Bell Pepper Restaurant" exists but shows no location; confirm before linking |
| Email | Not found | - | Optional |
| Delivery | Not confirmed | - | Off until confirmed (takeaway orders only) |
| Catering, buffet | Not offered | Owner (3 Dec 2026) | Both sections stay hidden |
| Cuisine, history, founding year | None published | - | Not stated anywhere on the site |

### How this was researched (3 Dec 2026)
- **Google Maps** serves the listing as a script-only page to automated readers (no name, hours,
  phone, reviews or photos in the response). We did not try to get around that.
- **Web search** (English and Arabic, by name, Arabic name, district and delivery apps: HungerStation,
  Jahez, Keeta, Ninja, Talabat): every "Bell Pepper" result was a different restaurant (Fujairah,
  Abu Dhabi, India, Ireland, Hanoi) or a single "bell pepper" dish on another restaurant's menu. Nothing
  matched the Al Badiah listing.
- The listing id (/g/11x...) suggests a recently created place, which fits the absence of online data.

## 2. Menu

`prisma/seed-data/menu.json` is empty on purpose. To publish the menu, either:
1. add categories and dishes in **Admin → Categories / Menu items** (each with EN/AR name, sizes,
   prices, optional calories and photo), or
2. send photos of the printed menu; they can be transcribed into `menu.json` (same format as the sister
   site: `categories[]` and `items[]` with `variants[]`, prices in halalas), then seeded with
   `SEED_RESET_MENU=1 npm run db:seed` on an empty database.

While the menu is empty: the menu page shows "Our menu is on its way", and the home page hides the
featured-dish spotlight, the hero dish carousel and the category grid. All of them appear automatically
as soon as dishes are added (featured dishes need the Featured tick).

## 3. Design

The design is the sister site's, unchanged in structure: same pages, sections, components, spacing,
type scale, radii and motion. Only restaurant-specific parts changed.

### Colour (from the logo)
The logo is glossy red script and yellow capitals on black (sampled: red #ED0609, yellow #F9E206).
The shared tokens keep their names so every component keeps its exact styling:

| Token | Before | Bell Pepper | Use | Contrast |
|---|---|---|---|---|
| sand (accent) | #D9C2A0 | #F9DE1F logo yellow | accent pills (ink text), labels on dark cards | ink on yellow 14:1 |
| sand-2 | #C9AD84 | #E0AD00 | star ratings | - |
| bronze | #7A5C33 | #C4070B pepper red | small labels, prices, step numbers on light | 5.2:1 on linen |
| maroon | #5B1B13 | #8A0508 | spare dark accent | - |
| pepper (new) | - | #ED0609 logo red | large accents only | - |
| linen, card, ink, muted | unchanged | unchanged | page ground, cards, text | as before |

The logo red itself (#ED0609) is 3.9:1 on linen, too low for small text, hence the deeper bronze.

### Logo
`docs/brand/logo-original.jpeg` (1600 × 533, on black) is converted by `scripts/assets/logo.mjs`:
the black is "unblended" into transparency, keeping the gloss, outlines and glow exactly as drawn
(`public/brand/logo-full.png`). The logo only sits on dark surfaces (hero header, floating bar, menu
panel, footer, admin). The script "B" of "Bell" is the favicon / app icon (on black) and the faint
mark in the empty cart (`logo-mark.png`).

### Type
Unchanged (Newsreader + DM Sans; Noto Naskh Arabic + Readex Pro). The logo's script and condensed
capitals are not reused as web fonts: the logo carries the brand voice, and the serif keeps the
shared design's hierarchy.

### Photos
No photos of Bell Pepper's food or premises exist online. The site uses 13 free Unsplash photos of
peppers and fresh produce (red, yellow, black, matching the logo), chosen so they suggest no particular
cuisine and show no recognisable restaurant interior. Central list: `src/content/brand.ts`. The home
hero is mirrored for Arabic so the headline always sits on the dark side of the photo.

### Copy
Written from verified facts only: the names, the district, and what the site lets visitors do (browse
the menu, build an order, send it on WhatsApp, get directions). The home "kitchen" section became a
three-step "How to order" section, because no kitchen story is published. Everything is editable in
Admin → Website text.

## 4. Changes from the sister site's code
- `cateringEnabled` setting (new migration): catering band, Catering and Book a Meeting pages are
  hidden from navigation, footer and sitemap (and set to noindex) until switched on.
- Empty phone / WhatsApp / hours are supported everywhere: buttons and rows are hidden, forms show a
  "coming soon" note, and the hours read "will be added soon" instead of a false "Closed now". Admin can
  save without them and has a "Show opening hours" switch.
- Photos for every section come from `src/content/brand.ts` instead of hard-coded dish slugs.
- Restaurant schema (JSON-LD) is built from settings and includes the map pin; empty fields are omitted.
- Browser storage and cookie names use a `bp_` prefix.

## 5. Open questions for the restaurant
1. ~~WhatsApp and phone~~ (supplied: +966 53 008 4807).
2. The real opening hours (the site shows placeholder times: every day, 6 AM to midnight).
3. Street address or landmark (only the district is known).
4. The menu: a full-resolution photo of the menu board (straight on, readable prices), or a delivery-app link; photos of the dishes.
5. Takeaway and delivery: which are offered, delivery area and fee.
6. Social media accounts (is @official_bellpepper on Instagram yours?).
7. Arabic brand name in copy: keep "مطعم أبراج المدينة" (as on the logo) or use "مطعم بيل بيبر" (as on the menu board)?
8. ~~Catering or a buffet~~ (not offered).
9. A short description of the restaurant (cuisine, story) in your own words, for the About page.
