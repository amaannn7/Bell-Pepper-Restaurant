# Bell Pepper Restaurant | مطعم أبراج المدينة لتقديم الوجبات

Website for Bell Pepper Restaurant, Al Badiah, Riyadh: an animated bilingual (English / Arabic, RTL)
site with the menu, a WhatsApp ordering cart, optional catering and meeting enquiries, and an admin
dashboard for the restaurant.

It is built on the same design system and code as its sister restaurant site, as a **separate project**:
its own repository, database, environment variables, image storage and Vercel project. Nothing here is
shared with, or connected to, the other site.

- **Public site:** `/en` and `/ar` (Home, Menu, Order Online, About, Contact; Catering and Book a Meeting
  appear once catering is switched on in the admin)
- **Admin:** `/admin` (menu, prices, photos, categories, restaurant details, website text, catering
  packages, reviews, gallery, enquiries inbox, admin users)

> **Before launch:** the restaurant's phone, WhatsApp number, opening hours, street address and menu are
> not published anywhere online, so they are left empty rather than invented. The site hides what is
> missing (ordering shows a "coming soon" note until the WhatsApp number is set). Fill them in under
> Admin → Restaurant details and Admin → Menu items. See `docs/01-research-and-plan.md`.

## Stack

| Part | Choice |
|---|---|
| Framework | Next.js 16.4 (App Router, Cache Components), React 19.3, TypeScript |
| Styling | Tailwind CSS 4, design tokens in `src/app/globals.css` (Bell Pepper red, yellow and black from the logo) |
| Design | Clean modern restaurant layout: dark rounded photo cards for heroes, white cards on linen, pill navigation. Newsreader + DM Sans (Noto Naskh Arabic + Readex Pro in Arabic) |
| Motion | Light CSS only: hero text rises on load, the hero photo settles from 106%, text fades in once, photos open from an inset frame, hover zooms (one shared IntersectionObserver), a reviews marquee. Motion for the cart, menus and dialogs. No scroll-jacking or smooth-scroll library. All off with reduced motion. |
| Photos | Representative Unsplash stock photos of peppers and fresh produce, 3840px WebP through `next/image`; credits in `docs/photo-credits.md`. Not photos of Bell Pepper's dishes or premises. |
| Data | PostgreSQL via Prisma 7 (`@prisma/adapter-pg`) |
| Auth | Email + password (bcrypt), signed httpOnly session cookie (jose), roles Owner / Editor |
| Images | Vercel Blob for admin uploads (local `public/uploads` in development) |
| Ordering | WhatsApp click-to-chat (`wa.me`) with a generated message |

Everything runs on free tiers: Vercel Hobby, Neon Postgres (free), Vercel Blob (included in Hobby).

## Deploy on Vercel (free)

Use a **new** GitHub repository, a **new** Vercel project and a **new** database for Bell Pepper. Never
reuse another restaurant's `DATABASE_URL`, `AUTH_SECRET` or Blob store.

1. **Put the code on GitHub.** Create a private repository (e.g. `bell-pepper-restaurant`) and push this folder.
2. **Import it in Vercel.** vercel.com → Add New → Project → choose the repository. The build command
   (`npm run vercel-build`, from `vercel.json`) is detected automatically.
3. **Add a database.** In the project: Storage → Create → **Neon** or **Prisma Postgres** (free) → connect it
   to this project. The site reads `DATABASE_URL` / `DATABASE_URL_UNPOOLED` (Neon) or `POSTGRES_URL`
   (Prisma Postgres) automatically (see `src/lib/db-url.ts`).
4. **Add image storage.** Storage → Create → **Blob** → connect. This adds `BLOB_READ_WRITE_TOKEN`.
5. **Add environment variables** (Settings → Environment Variables):

   | Name | Value |
   |---|---|
   | `AUTH_SECRET` | a new long random string: `openssl rand -base64 48` |
   | `ADMIN_EMAIL` | the owner's email for the first admin account |
   | `ADMIN_PASSWORD` | a strong password (12+ characters, letters and a number) |
   | `NEXT_PUBLIC_SITE_URL` | your address, e.g. `https://bell-pepper-restaurant.vercel.app` (later your own domain) |
   | `NEXT_PUBLIC_ALLOW_INDEXING` | `false` while testing; `true` when you go live |

6. **Deploy.** The build applies the migrations and fills the empty database with the website text, the
   restaurant details and the gallery. It never overwrites changes made later in the admin.
7. Open `https://your-site/admin`, sign in, change the password under **Account**, then fill in the
   missing details (Overview lists them).

Without a database the site still deploys from the built-in defaults; the admin shows
"Database not connected" until step 3 is done.

### Custom domain
Vercel → Settings → Domains → add the domain and follow the DNS instructions. Then set
`NEXT_PUBLIC_SITE_URL` to it and `NEXT_PUBLIC_ALLOW_INDEXING=true`, and redeploy.

## Run locally

Requirements: Node 24 and PostgreSQL (or a free Neon database URL).

```bash
npm install
cp .env.example .env          # DATABASE_URL (its own database, e.g. .../bellpepper), AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npx prisma migrate deploy     # create tables
npm run db:seed               # website text, settings, gallery, first admin
npm run dev                   # http://localhost:3000
```

Useful scripts: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `npm run db:studio`.
Seed options: `SEED_RESET_SETTINGS=1` (restore restaurant details to the defaults),
`SEED_RESET_MENU=1` (replace the menu with `prisma/seed-data/menu.json`), `SEED_RESET_GALLERY=1`.

## Where things live

| What | Where |
|---|---|
| Brand constants: logo, map pin, which photo each section uses | `src/content/brand.ts` |
| Default restaurant details (empty where not verified) | `src/content/settings-defaults.ts` |
| Default website text (EN + AR, editable in admin) | `src/content/defaults.ts` |
| Interface labels (buttons, forms) | `src/i18n/dictionaries.ts` |
| Colours and type | `src/app/globals.css`, `src/app/fonts.ts` |
| Menu seed (empty: no menu is published) | `prisma/seed-data/menu.json` |
| WhatsApp message builders (tested) | `src/lib/whatsapp.ts`, tests in `src/lib/__tests__` |
| Opening-hours logic (Riyadh time, after-midnight closing) | `src/lib/hours.ts` |
| Cart | `src/store/cart.tsx` (saved in the browser, re-priced against the live menu) |
| Animations | `src/app/globals.css` (Motion section), `src/components/motion/*`, `src/components/home/*` |
| Admin pages and actions | `src/app/admin/*`, `src/app/admin/actions.ts` |
| Logo files (from the official logo, never redrawn) | `public/brand/`, built by `scripts/assets/logo.mjs` from `docs/brand/logo-original.jpeg` |
| Site photos | `public/images/site/`, built by `scripts/assets/stock-images.mjs` |

## How ordering works

1. Customers add dishes (size, quantity, special instructions) to the cart.
2. On **Order Online** they enter name, phone, takeaway or delivery (and address).
3. **Send order on WhatsApp** opens WhatsApp with the full order addressed to the restaurant's WhatsApp
   number (Admin → Restaurant details). A copy appears in Admin → Enquiries.
4. Until a WhatsApp number is set, the order page, contact form and catering forms show a "coming soon"
   note with directions instead of a send button.

## Content rules

- Nothing is invented: no dishes, prices, hours, numbers, reviews, history or cuisine claims. Missing
  values are hidden or shown as "will be added soon".
- Reviews are added only by the restaurant, word for word. With none added, the site links to Google.
- Buffet and catering sections stay hidden until switched on in Admin → Restaurant details.
- See `docs/01-research-and-plan.md` for sources and open questions, and `docs/03-launch-checklist.md`.
