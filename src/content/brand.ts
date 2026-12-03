/**
 * Bell Pepper brand constants that are not edited in the admin: logo files, the map pin, and which
 * photo each part of the site uses. Restaurant details (name, phone, hours...) live in
 * settings-defaults.ts and the admin; website text lives in defaults.ts and the admin.
 *
 * Photos: representative Pexels stock photos of dishes that are on Bell Pepper's menu board (credits in
 * docs/photo-credits.md). They are not photos of Bell Pepper's own food or premises; replace them with
 * the restaurant's photos when available (dish photos in Admin > Menu items, gallery in Admin > Gallery).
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

const porotta = p("kitchen-porotta", "A stack of flaky porottas", "كومة من خبز البوروتا الطبقي");
const frying = p("kitchen-frying", "Banana fritters frying in a kadai", "قلي فطائر الموز في مقلاة عميقة");
const fishFrying = p("kitchen-fish", "Fish frying in an iron pan", "سمك يُقلى في مقلاة حديدية");
const biryani = p("band-biryani", "A plate of biryani with lemon", "طبق برياني مع الليمون");
const leaf = p("banana-leaf-meal", "A South Indian meal served on a banana leaf", "وجبة جنوب هندية على ورقة موز");
const breakfast = p("south-indian-breakfast", "Dosa, idli, chutneys and sambar on banana leaves", "دوسا وإدلي مع الصلصات والسامبار على أوراق الموز");
const thali = p("kerala-thali", "Rice with prawn curry, chicken and vegetables on a steel plate", "أرز مع كاري الروبيان والدجاج والخضار في طبق معدني");
const sadya = p("kerala-sadya", "A Kerala-style meal on a banana leaf", "وجبة على طريقة كيرالا على ورقة موز");
const noodles = p("noodles-dark", "A plate of vegetable noodles", "طبق نودلز بالخضار");
const appamBreakfast = p("appam-breakfast", "Appam with egg curry and chutney on a banana leaf", "أبام مع كاري البيض والصلصة على ورقة موز");
const pot = p("biryani-pot", "Biryani served in a clay pot", "برياني في قدر فخاري");
const gheeRice = p("ghee-rice", "Ghee rice with cashews in a clay pot", "أرز بالسمن مع الكاجو في قدر فخاري");
const fishMasala = p("fish-masala", "Fish fried in a spicy masala", "سمك مقلي بالبهارات الحارة");
const fishFry = p("fish-fry", "Fried fish slices with lemon and chilli", "شرائح سمك مقلية مع الليمون والفلفل");
const appam = p("appam-plate", "Appams on a clay plate", "أبام على طبق فخاري");
const chickenIdli = p("chicken-curry-idli", "Chicken curry with idli on a banana leaf", "كاري الدجاج مع الإدلي على ورقة موز");
const mutton = p("mutton-curry-pot", "Mutton curry in a pot", "كاري لحم الضأن في قدر");
const biryaniPapad = p("biryani-papad", "Biryani with crisp papad", "برياني مع البباد المقرمش");
const keralaBreakfast = p("kerala-breakfast", "Appam, chickpea curry, eggs and banana on a banana leaf", "أبام مع كاري الحمص والبيض والموز على ورقة موز");
const porottaChicken = p("porotta-chicken", "Porotta with chicken curry and onions", "بوروتا مع كاري الدجاج والبصل");
const idliVada = p("idli-vada", "Idli, vada, sambar and coffee on a banana leaf", "إدلي ووادا مع السامبار والقهوة على ورقة موز");

export const siteImages = {
  hero: {
    en: p("hero-home", "Biryani in a steel pot with a cup of curry", "برياني في قدر معدني مع كوب من الكاري"),
    ar: p("hero-home-rtl", "Biryani in a steel pot with a cup of curry", "برياني في قدر معدني مع كوب من الكاري"),
  },
  /** Round photo in the white band under the home hero. */
  band: biryani,
  /** Home "kitchen" section: large photo, inset photo, third (not shown, kept for the alt text order). */
  kitchen: [frying, porotta, fishFrying],
  cateringBand: leaf,
  buffet: sadya,
  pages: {
    menu: leaf,
    order: porottaChicken,
    contact: mutton,
    meeting: sadya,
    about: sadya,
    catering: leaf,
    notFound: noodles,
  },
  /** About page: three alternating blocks, each a large photo with a small inset. */
  about: [
    { image: appamBreakfast, inset: appam },
    { image: pot, inset: gheeRice },
    { image: fishMasala, inset: fishFry },
  ],
  /** Catering page (off for Bell Pepper): one photo per service (five), then three tall tiles. */
  cateringServices: [leaf, sadya, thali, breakfast, pot],
  cateringTiles: [mutton, biryaniPapad, chickenIdli],
  /** Seeded into the home gallery (replace with the restaurant's own photos in Admin > Gallery). */
  gallery: [chickenIdli, mutton, biryaniPapad, keralaBreakfast, idliVada],
};

/** Picks the alt text for a locale. */
export function alt(photo: Photo, locale: "en" | "ar"): string {
  return locale === "ar" ? photo.altAr : photo.altEn;
}
