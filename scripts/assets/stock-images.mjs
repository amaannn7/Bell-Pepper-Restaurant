// Builds the site's 4K photos from the original Unsplash downloads.
//   node scripts/assets/stock-images.mjs <originals-dir>
// <originals-dir> holds <unsplash-id>.jpg files (full-resolution downloads, all 3840px wide or more,
// so no upscaling is needed). Output: public/images/site/<name>.webp, 3840px long edge, quality 88.
// Credits for every photo are in docs/photo-credits.md.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

/** Output name -> Unsplash photo id. */
export const PHOTOS = {
  "hero-home": "fEXzwRXKNBk", // David Clode: red peppers in a shaft of light on black
  "peppers-red-yellow": "R5W3jVYGDLk", // David Rotimi
  "peppers-fire": "pqoNaY73NAY", // Anton Darius
  "chopping-board": "S2Eql9vHN3o", // Or Hakim
  "chillies-grill": "rFt-SHwaXeA", // Jason Leung
  "peppers-grill": "BKkeurJTEHo", // John Cameron
  "peppers-red": "OVBiRdLWFJM", // Vitolda Klein
  "peppers-basket": "hosG6-qjRak", // Rens D
  "peppers-market": "vYMRkFYQq-M", // Gabriel Ghnassia
  vegetables: "lzyaeNQ9wU4", // Collab Media
  "kitchen-flame": "TwGTnEwSawI", // Max Griss
  "pepper-single": "sMdE018Awyw", // Julia Vivcharyk
  "peppers-black": "axV34gDr07U", // Nik
};

const [origDir] = process.argv.slice(2);
if (!origDir) {
  console.error("Usage: node scripts/assets/stock-images.mjs <originals-dir>");
  process.exit(1);
}
const MAX = 3840;
fs.mkdirSync("public/images/site", { recursive: true });
for (const [name, id] of Object.entries(PHOTOS)) {
  const src = path.join(origDir, `${id}.jpg`);
  const save = (pipeline, file) => pipeline.resize(MAX, MAX, { fit: "inside", withoutEnlargement: true }).webp({ quality: 88, effort: 5 }).toFile(`public/images/site/${file}.webp`);
  const info = await save(sharp(src).rotate(), name);
  console.log(name, info.width, "x", info.height, Math.round(info.size / 1024) + "KB");
  // The home hero keeps the peppers on the right and dark space under the English headline (left).
  // Arabic reads from the right, so the Arabic page uses a mirrored copy.
  if (name === "hero-home") await save(sharp(src).rotate().flop(), "hero-home-rtl");
}

// Social sharing image (1200 x 630): the hero photo, darkened, with the official logo.
const logo = await sharp("public/brand/logo-full.png").resize({ width: 820 }).toBuffer();
const bg = await sharp(path.join(origDir, `${PHOTOS["hero-home"]}.jpg`)).resize(1200, 630, { fit: "cover", position: "centre" }).modulate({ brightness: 0.55 }).toBuffer();
await sharp(bg).composite([{ input: logo, gravity: "centre" }]).jpeg({ quality: 86 }).toFile("public/og-image.jpg");
console.log("og-image done");
