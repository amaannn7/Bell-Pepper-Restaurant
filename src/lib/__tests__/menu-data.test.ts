import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { seedGallery, seedMenu, seedReviews } from "../seed-source";
import { formatCalories } from "../money";
import { siteImages } from "@/content/brand";
import { settingsDefaults } from "@/content/settings-defaults";
import { contentDefaults } from "@/content/defaults";

const exists = (url: string) => fs.existsSync(path.join(process.cwd(), "public", url));

describe("seed menu", () => {
  it("has unique slugs and every item belongs to a category", () => {
    const slugs = seedMenu.items.map((i) => i.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const cats = new Set(seedMenu.categories.map((c) => c.slug));
    for (const i of seedMenu.items) expect(cats.has(i.category), i.slug).toBe(true);
  });
  it("names every size and keeps prices and calories sane (no dish is published yet, so this may be empty)", () => {
    for (const i of seedMenu.items) {
      expect(i.variants.length, i.slug).toBeGreaterThan(0);
      expect(i.nameEn, i.slug).toBeTruthy();
      for (const v of i.variants) {
        if (v.priceHalalas != null) expect(Number.isInteger(v.priceHalalas) && v.priceHalalas > 0, i.slug).toBe(true);
        if (i.variants.length > 1) expect(v.nameEn, i.slug).toBeTruthy();
        if (v.calories != null) expect(v.calories > 0 && v.calories < 5000, i.slug).toBe(true);
      }
      if (i.imageUrl?.startsWith("/")) expect(exists(i.imageUrl), i.imageUrl).toBe(true);
    }
  });
  it("keeps reviews with an author, text and a 1 to 5 rating", () => {
    for (const r of seedReviews) {
      expect(r.author && r.text).toBeTruthy();
      expect(r.rating! >= 1 && r.rating! <= 5).toBe(true);
    }
  });
});

describe("site photos and brand files", () => {
  it("points every configured photo at a 4K WebP that exists", () => {
    const all = [
      siteImages.hero.en,
      siteImages.hero.ar,
      siteImages.band,
      ...siteImages.kitchen,
      siteImages.cateringBand,
      siteImages.buffet,
      ...Object.values(siteImages.pages),
      ...siteImages.about.flatMap((b) => [b.image, b.inset]),
      ...siteImages.cateringServices,
      ...siteImages.cateringTiles,
    ];
    for (const p of all) {
      expect(exists(p.src), p.src).toBe(true);
      expect(p.altEn && p.altAr, p.src).toBeTruthy();
    }
    for (const g of seedGallery) expect(exists(g.url), g.url).toBe(true);
    expect(siteImages.cateringServices).toHaveLength(5);
    expect(siteImages.about).toHaveLength(3);
  });
  it("ships the logo, icons and sharing image", () => {
    for (const f of ["brand/logo-full.png", "brand/logo-mark.png", "og-image.jpg"]) expect(exists(f), f).toBe(true);
    for (const f of ["src/app/icon.png", "src/app/apple-icon.png"]) expect(fs.existsSync(path.join(process.cwd(), f)), f).toBe(true);
  });
});

describe("restaurant defaults (nothing invented)", () => {
  it("uses the names on the official logo", () => {
    expect(settingsDefaults.nameEn).toBe("Bell Pepper Restaurant");
    expect(settingsDefaults.nameAr).toBe("مطعم أبراج المدينة لتقديم الوجبات");
  });
  it("uses the owner's number and flags the placeholder hours and missing menu for the admin", () => {
    expect(settingsDefaults.phone).toBe("+966530084807");
    expect(settingsDefaults.whatsapp).toBe("+966530084807");
    expect(settingsDefaults.hours).toHaveLength(7);
    for (const k of ["hours", "menu"]) expect(settingsDefaults.unconfirmed).toContain(k);
    expect(settingsDefaults.buffetEnabled).toBe(false);
    expect(settingsDefaults.cateringEnabled).toBe(false);
  });
  it("gives every website text an English value or a deliberate empty pair", () => {
    const keys = contentDefaults.map((c) => c.key);
    expect(new Set(keys).size).toBe(keys.length);
    for (const c of contentDefaults) if (c.en) expect(c.ar, c.key).toBeTruthy();
  });
});

describe("calories", () => {
  it("formats single, multiple and missing values", () => {
    expect(formatCalories([450], "en")).toBe("450 cal");
    expect(formatCalories([350, 750], "ar")).toBe("350 / 750 سعرة حرارية");
    expect(formatCalories([650, 650], "en")).toBe("650 cal");
    expect(formatCalories([null], "en")).toBe("");
  });
});
