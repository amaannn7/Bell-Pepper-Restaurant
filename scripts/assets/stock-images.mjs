// Builds the site's photos and the menu's dish photos from the original Pexels downloads.
//   node scripts/assets/stock-images.mjs <originals-dir>
// <originals-dir> holds <pexels-id>.jpg files (the full-size originals from
// https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg).
// Output:
//   public/images/site/<name>.webp   section photos, up to 3840px long edge, quality 86
//   public/images/menu/<slug>.webp   dish photos, up to 1600px long edge, quality 82
//   public/og-image.jpg              social sharing image (hero photo + logo)
// Credits for every photo are in docs/photo-credits.md. They are representative stock photos of the
// dishes on Bell Pepper's menu board, not photos of Bell Pepper's own food.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

/** Section photos: output name -> Pexels photo id. */
export const SITE = {
  "hero-porotta": "9609857", // grilled porottas on a dark cloth (mirrored for Arabic, below)
  "porotta-chicken": "10810650", // porotta with chicken curry and onions
  "band-biryani": "9738983", // biryani on a plate with lemon
  "kitchen-frying": "37805340", // street cook frying banana fritters in a kadai
  "kitchen-porotta": "39833402", // a stack of porottas
  "kitchen-fish": "37316378", // fish frying in an iron kadai
  "banana-leaf-meal": "14132112", // South Indian meal on a banana leaf
  "south-indian-breakfast": "35539315", // dosa, idli, chutneys, sambar on banana leaves
  "kerala-thali": "9557675", // rice, prawn curry, chicken, vegetables on a steel plate
  "kerala-sadya": "5410418", // Kerala meal on a banana leaf
  "noodles-dark": "2764905", // vegetable noodles on black
  "appam-breakfast": "9557674", // appam, egg curry and chutney on a banana leaf
  "biryani-pot": "7394819", // biryani in a clay pot
  "ghee-rice": "34159107", // rice with cashews in a clay pot
  "fish-masala": "36058197", // Kerala-style masala fried fish
  "fish-fry": "35267272", // fried fish slices with lemon and chilli
  "appam-plate": "39851682", // appams on a terracotta plate
  "chicken-curry-idli": "10810653", // chicken curry with cashews and idli on a banana leaf
  "mutton-curry-pot": "9609849", // mutton curry in a pot
  "biryani-papad": "35539325", // biryani with papad
  "kerala-breakfast": "13220317", // appam, kadala curry, eggs and banana on a banana leaf
  "idli-vada": "14831540", // idli, vada, sambar and coffee on a banana leaf
};

/** Dish photos: menu item slug -> Pexels photo id. Only dishes a photo really shows; the rest have none. */
export const DISHES = {
  tea: "37186989",
  coffee: "16128085",
  porotta: "39833402",
  appam: "39851682",
  idli: "31199041",
  dosa: "20422138",
  "masala-dosa": "12392915",
  "ghee-roast": "20422121",
  "poori-set": "31150256",
  chappathi: "5589943",
  puttu: "17104944",
  "egg-curry": "40247278",
  "egg-roast": "35267285",
  chana: "9287035",
  "fish-curry": "35532834",
  "fish-curry-seafood": "35532834",
  meals: "5410418",
  "ghee-rice": "34159107",
  "chicken-biriyani": "7394819",
  "beef-biriyani": "5410401",
  "mutton-biriyani": "28674660",
  "chicken-masala": "35629938",
  "chicken-kuruma": "38400477",
  "chicken-roast": "29684985",
  "butter-chicken": "37295815",
  "chicken-chilly": "28674534",
  "chicken-manjoori": "35071815",
  "beef-curry": "9392998",
  "mutton-masala": "9609846",
  "mutton-curry": "29684989",
  "fish-fry": "35267272",
  "fish-masala": "36058197",
  "squid-masala": "33516245",
  "prawn-masala": "9609841",
  "chana-masala": "9287032",
  "paneer-butter-masala": "12737805",
  "gopi-chilly": "35071828",
  "fried-rice-veg": "3926124",
  "fried-rice-chicken": "19792090",
  "fried-rice-egg": "30392941",
  "noodles-veg": "3926135",
  "noodles-chicken": "34170982",
  "noodles-mix": "34170981",
  "kothu-porotta-chicken": "35071814",
  "shuk-shuka-jubin": "35672959",
  "banana-fry": "5410407",
  vada: "37421009",
};

const [origDir] = process.argv.slice(2);
if (!origDir) {
  console.error("Usage: node scripts/assets/stock-images.mjs <originals-dir>");
  process.exit(1);
}
const src = (id) => path.join(origDir, `${id}.jpg`);
const save = (input, max, quality, file) =>
  sharp(input).rotate().resize(max, max, { fit: "inside", withoutEnlargement: true }).webp({ quality, effort: 5 }).toFile(file);

fs.mkdirSync("public/images/site", { recursive: true });
fs.mkdirSync("public/images/menu", { recursive: true });
for (const [name, id] of Object.entries(SITE)) {
  if (name === "hero-porotta") continue;
  const info = await save(src(id), 3840, 86, `public/images/site/${name}.webp`);
  console.log("site", name, info.width, "x", info.height, Math.round(info.size / 1024) + "KB");
}
// The home hero keeps the porottas on the right, away from the English headline (left). Arabic reads
// from the right, so the Arabic page uses a mirrored copy. (Hero files get a new name whenever the photo
// changes: browsers cache optimised images for a year, so reusing a name would keep showing the old one.)
const hero = (flop) => sharp(src(SITE["hero-porotta"])).rotate().flop(flop).resize(3840, 3840, { fit: "inside", withoutEnlargement: true }).webp({ quality: 86, effort: 5 });
await hero(false).toFile("public/images/site/hero-porotta.webp");
await hero(true).toFile("public/images/site/hero-porotta-rtl.webp");

for (const [slug, id] of Object.entries(DISHES)) {
  const info = await save(src(id), 1600, 82, `public/images/menu/${slug}.webp`);
  console.log("dish", slug, info.width, "x", info.height, Math.round(info.size / 1024) + "KB");
}

// Social sharing image (1200 x 630): the hero photo, darkened, with the official logo.
const logo = await sharp("public/brand/logo-full.png").resize({ width: 820 }).toBuffer();
const bg = await sharp(src(SITE["hero-porotta"])).rotate().resize(1200, 630, { fit: "cover", position: "centre" }).modulate({ brightness: 0.5 }).toBuffer();
await sharp(bg).composite([{ input: logo, gravity: "centre" }]).jpeg({ quality: 86 }).toFile("public/og-image.jpg");
console.log("og-image done");
