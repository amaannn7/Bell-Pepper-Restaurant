# Launch checklist

## 1. Get from the restaurant (shown as reminders in Admin → Overview)
- [ ] WhatsApp number for orders (ordering stays in "coming soon" mode until it is set).
- [ ] Phone number for calls.
- [ ] Opening hours, then tick "Show opening hours on the website".
- [ ] Street address or landmark (only the district, Al Badiah, is known).
- [ ] The menu with prices (printed menu photos or a delivery-app link) and dish photos.
- [ ] Takeaway / delivery: which are offered; delivery area and fee.
- [ ] Social links (confirm whether Instagram @official_bellpepper is theirs).
- [ ] Arabic brand name in copy: "مطعم أبراج المدينة" (logo) or "بيل بيبر".
- [ ] Catering or buffet: switch on in Restaurant details only if offered, after filling in the text.
- [ ] Their own description for the About page; review all of Admin → Website text.
- [ ] Happy to show representative stock photos for now (credits in `docs/photo-credits.md`).

## 2. Staging
- [ ] New GitHub repository, new Vercel project, new database, new Blob store, new `AUTH_SECRET`
      (nothing shared with any other restaurant site).
- [ ] Deploy with `NEXT_PUBLIC_ALLOW_INDEXING=false` (robots.txt disallows everything, every page noindex).
- [ ] Sign in to `/admin`, change the password, create Editor accounts for staff.
- [ ] Enter the details from section 1 and add the menu.
- [ ] Place a test order on a phone; check the WhatsApp message arrives at the right number.
- [ ] Send a test contact message (and a catering enquiry if catering is on).
- [ ] Upload one photo in the admin to confirm Vercel Blob is connected.

## 3. Go live
- [ ] Add the domain in Vercel and point DNS as instructed.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the domain and `NEXT_PUBLIC_ALLOW_INDEXING=true`; redeploy.
- [ ] Google Search Console: add the domain, submit `https://your-domain/sitemap.xml`.
- [ ] Google Business Profile: set the website link, and add the phone and hours there too.
- [ ] Put the website link on social and delivery-app profiles.

## 4. Rollback
- Vercel → Deployments → pick the previous deployment → Promote to Production (instant).
- Admin edits are in the database and are not rolled back by this; Neon keeps short point-in-time
  history on its free plan (Neon console → Restore).
