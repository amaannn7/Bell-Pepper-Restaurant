/**
 * Bell Pepper brand constants that are not edited in the admin: logo files, the map pin, and which
 * photo each part of the site uses. Restaurant details (name, phone, hours...) live in
 * settings-defaults.ts and the admin; website text lives in defaults.ts and the admin.
 *
 * Photos: representative Unsplash stock photos of peppers and fresh produce (credits in
 * docs/photo-credits.md). They are not photos of Bell Pepper's dishes or premises. Dishes show their
 * own photos once the restaurant adds them in Admin > Menu items.
 */
export const brand = {
  /** Map pin from the restaurant's Google Maps listing (Al Badiah, Riyadh). */
  geo: { latitude: 24.620095, longitude: 46.6852799 },
  /** Official logo lockup (Arabic name, "Bell Pepper" script, "RESTAURANT"), transparent, for dark grounds. */
  logo: { src: "/brand/logo-full.png", width: 1576, height: 437 },
  themeColor: "#16120f",
} as const;

type Photo = { src: string; altEn: string; altAr: string };
const p = (name: string, altEn: string, altAr: string): Photo => ({ src: `/images/site/${name}.webp`, altEn, altAr });

const redYellow = p("peppers-red-yellow", "A yellow bell pepper among red peppers", "فلفل رومي أصفر بين حبات الفلفل الأحمر");
const fire = p("peppers-fire", "Peppers roasting over an open flame", "فلفل يُشوى على لهب مكشوف");
const chopping = p("chopping-board", "Vegetables being chopped on a wooden board", "تقطيع الخضار على لوح خشبي");
const chillies = p("chillies-grill", "Red peppers grilling with salt", "فلفل أحمر يُشوى مع الملح");
const grill = p("peppers-grill", "Red peppers on a grill", "فلفل أحمر على الشواية");
const red = p("peppers-red", "Fresh red bell peppers", "فلفل رومي أحمر طازج");
const basket = p("peppers-basket", "Red and yellow bell peppers in a basket", "فلفل رومي أحمر وأصفر في سلة");
const market = p("peppers-market", "Red, yellow and orange bell peppers", "فلفل رومي أحمر وأصفر وبرتقالي");
const veg = p("vegetables", "Fresh vegetables", "خضار طازجة");
const flame = p("kitchen-flame", "A pan over a high flame", "مقلاة فوق لهب عالٍ");
const single = p("pepper-single", "A red bell pepper on black", "فلفلة رومية حمراء على خلفية سوداء");
const black = p("peppers-black", "Red peppers on black", "فلفل أحمر على خلفية سوداء");

export const siteImages = {
  hero: {
    en: p("hero-home", "Red peppers catching the light on a dark table", "فلفل أحمر تحت الضوء على طاولة داكنة"),
    ar: p("hero-home-rtl", "Red peppers catching the light on a dark table", "فلفل أحمر تحت الضوء على طاولة داكنة"),
  },
  /** Round photo in the white band under the home hero. */
  band: redYellow,
  /** Home "kitchen" section: large photo, inset photo, third (not shown, kept for the alt text order). */
  kitchen: [flame, chopping, fire],
  cateringBand: fire,
  buffet: grill,
  pages: {
    menu: red,
    order: basket,
    contact: veg,
    meeting: market,
    about: redYellow,
    catering: fire,
    notFound: single,
  },
  /** About page: three alternating blocks, each a large photo with a small inset. */
  about: [
    { image: single, inset: redYellow },
    { image: chopping, inset: basket },
    { image: chillies, inset: red },
  ],
  /** Catering page: one photo per service (five), then three tall tiles. */
  cateringServices: [grill, flame, market, veg, chillies],
  cateringTiles: [black, single, grill],
  /** Seeded into the home gallery (replace with the restaurant's own photos in Admin > Gallery). */
  gallery: [black, redYellow, fire, basket, market],
};

/** Picks the alt text for a locale. */
export function alt(photo: Photo, locale: "en" | "ar"): string {
  return locale === "ar" ? photo.altAr : photo.altEn;
}
