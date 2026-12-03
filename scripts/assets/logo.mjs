// Builds transparent versions of the official Bell Pepper logo (no redrawing) and the app icons.
//   node scripts/assets/logo.mjs
// The supplied logo (docs/brand/logo-original.jpeg) is drawn on pure black. Every surface it sits on
// in the site is dark, so the black is "unblended": alpha comes from brightness and the colour is
// divided back out, which keeps the glossy highlights, outlines and glow exactly as drawn.
import sharp from "sharp";

const src = process.env.LOGO_SRC || "docs/brand/logo-original.jpeg";
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;
const out = Buffer.alloc(W * H * 4);
for (let p = 0, q = 0; p < data.length; p += 3, q += 4) {
  const r = data[p], g = data[p + 1], b = data[p + 2];
  const m = Math.max(r, g, b);
  // Below ~14 is JPEG noise in the black background.
  let a = Math.min(1, Math.max(0, (m - 14) / (255 - 14)));
  const un = (c) => (a > 0.001 ? Math.min(255, Math.round(c / (m / 255 || 1))) : 0);
  out.set([un(r), un(g), un(b), Math.round(a * 255)], q);
}
const img = () => sharp(out, { raw: { width: W, height: H, channels: 4 } });

// Full lockup: Arabic name, "Bell Pepper" script and "RESTAURANT".
await img().png().toBuffer().then((b) => sharp(b).trim({ threshold: 1 }).png({ compressionLevel: 9 }).toFile("public/brand/logo-full.png"));

// The script "B" of "Bell": transparent mark (cart, admin) and app icons on the logo's black.
// Crop box is in original (1600 x 533) coordinates.
const box = { left: 10, top: 222, width: 180, height: 222 };
await img().extract(box).png().toBuffer().then((b) => sharp(b).trim({ threshold: 1 }).png({ compressionLevel: 9 }).toFile("public/brand/logo-mark.png"));
const B = await sharp(src).extract(box).png().toBuffer();
const mark = await sharp(B).resize(380, 380, { fit: "contain", background: "#000" }).png().toBuffer();
const base = await sharp({ create: { width: 512, height: 512, channels: 3, background: "#000000" } })
  .composite([{ input: mark, gravity: "center" }])
  .png()
  .toBuffer();
await sharp(base).resize(256, 256).png().toFile("src/app/icon.png");
await sharp(base).resize(180, 180).png().toFile("src/app/apple-icon.png");
console.log("logo done", W, H);
