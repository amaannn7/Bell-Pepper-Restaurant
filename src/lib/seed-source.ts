/**
 * The verified seed data as plain objects. Used by prisma/seed.ts to fill the database, and by
 * the public site as a read-only fallback when DATABASE_URL is not set (for example, a first
 * preview deploy before the database is connected).
 */
import menu from "../../prisma/seed-data/menu.json";
import { contentDefaults } from "@/content/defaults";
import { settingsDefaults } from "@/content/settings-defaults";
import { siteImages } from "@/content/brand";
import type { CategoryData, ContentMap, GalleryImageData, ReviewData, SiteSettingsData } from "./types";

type SeedVariant = { nameEn: string; nameAr: string; priceHalalas: number | null; calories: number | null; sortOrder: number };
export type SeedItem = {
  slug: string;
  category: string;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  imageUrl: string | null;
  cutoutUrl: string | null;
  cutoutWhole: boolean;
  isFeatured: boolean;
  isPopular: boolean;
  isAvailable: boolean;
  sortOrder: number;
  source: string;
  variants: SeedVariant[];
};
export type SeedCategory = { slug: string; nameEn: string; nameAr: string; descriptionEn: string; descriptionAr: string; sortOrder: number };

export const seedMenu = menu as { source: string; categories: SeedCategory[]; items: SeedItem[] };

/** Home gallery seed: representative photos (see src/content/brand.ts). Replace them in Admin > Gallery. */
export const seedGallery: { url: string; altEn: string; altAr: string }[] = siteImages.gallery.map((g) => ({ url: g.src, altEn: g.altEn, altAr: g.altAr }));

export function seedCategoriesData(): CategoryData[] {
  return seedMenu.categories.map((c) => ({
    id: c.slug,
    slug: c.slug,
    nameEn: c.nameEn,
    nameAr: c.nameAr,
    descriptionEn: c.descriptionEn || null,
    descriptionAr: c.descriptionAr || null,
    items: seedMenu.items
      .filter((i) => i.category === c.slug)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((i) => ({
        id: i.slug,
        slug: i.slug,
        categorySlug: c.slug,
        nameEn: i.nameEn,
        nameAr: i.nameAr,
        descriptionEn: i.descriptionEn,
        descriptionAr: i.descriptionAr,
        imageUrl: i.imageUrl,
        cutoutUrl: i.cutoutUrl,
        cutoutWhole: i.cutoutWhole,
        isFeatured: i.isFeatured,
        isPopular: i.isPopular,
        isAvailable: i.isAvailable,
        variants: i.variants.map((v, n) => ({
          id: `${i.slug}-${n}`,
          nameEn: v.nameEn,
          nameAr: v.nameAr,
          priceHalalas: v.priceHalalas,
          calories: v.calories,
        })),
      })),
  }));
}

/**
 * Reviews are added only by the restaurant, word for word, in Admin > Reviews. None were supplied for
 * Bell Pepper (Google Maps does not allow automated reading), so the home page links to Google instead.
 */
export const seedReviews: Omit<ReviewData, "id">[] = [];

export function seedReviewsData(): ReviewData[] {
  return seedReviews.map((r, i) => ({ ...r, id: `review-${i}` }));
}

export function seedContentMap(): ContentMap {
  return Object.fromEntries(contentDefaults.map((c) => [c.key, { en: c.en, ar: c.ar }]));
}

export function seedSettings(): SiteSettingsData {
  return settingsDefaults;
}

export function seedGalleryData(): GalleryImageData[] {
  return seedGallery.map((g, i) => ({ id: `gallery-${i}`, url: g.url, altEn: g.altEn, altAr: g.altAr }));
}
