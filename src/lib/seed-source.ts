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
 * Google reviews of Bell Pepper Restaurant, word for word (typos and capitals as written), from screenshots
 * of the Google Maps listing supplied by the owner on 4 Dec 2026. All seven are 5-star. Dates are left out
 * because Google only shows relative ones ("a year ago"). More can be added in Admin > Reviews.
 */
const g = (author: string, text: string): Omit<ReviewData, "id"> => ({ author, text, rating: 5, source: "Google", dateText: null, lang: "en" });
export const seedReviews: Omit<ReviewData, "id">[] = [
  g(
    "Mary Ann Nerizon",
    "Their Indian food is flavorful and delicious! I ate there with my Indian friends, and we requested to lessen the level of spiciness — everything still tasted amazing. The food portions are larger than those at other Indian restaurants I’ve tried here in Riyadh. The staff are friendly and approachable. The space is small, but I noticed that most of their customers prefer takeout rather than dining in.",
  ),
  g(
    "Sohail Ahmadkk",
    "I am from Pakistan, and I recently had the pleasure of dining at this Indian restaurant. The food was absolutely delicious — full of rich flavors and perfectly cooked. I was genuinely impressed by the taste.\n\nWhat stood out even more was the staff. They were incredibly respectful, kind, and welcoming. I have visited many restaurants, but I have never come across such polite and well-mannered workers. Their hospitality made me feel truly comfortable and appreciated.\n\nOverall, I had a wonderful experience, and I am very happy. I highly recommend this restaurant to anyone looking for great food and excellent service. I will definitely be coming back!",
  ),
  g(
    "Muhamedalibabu Rajak",
    "ONE OF THE BEST SOUTH INDIAN RESTAURANT IN RIYADH GOOD SERIVICE REASONABLE PRICE AND VARIETY OF TASTY SOUTH INDIAN FOOD AND THE TABLE SERVICE IS EXCELLENT THE MALLU GUYS WILL REALLY WIN YOUR HEART MUST VISIT ONCE AND ENJOY WITH FAMILY",
  ),
  g("Jane Fernandes", "Nostalgic food is a must try...highly recommended... Plus seafood, non-veg and biriyani are money's worth..."),
  g("Sarath Ayyakutty", "Delicious food and good service\nFriendly atmosphere ❤️"),
  g("Muhammed ansari NN", "When you dine here .. you feels like you are something"),
  g(
    "Faizal Mayyu",
    "There are very few Malayali hotels in Riyadh that I haven't stayed at.\nSuch delicious food at reasonable prices is only available here ❤️👍",
  ),
];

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
