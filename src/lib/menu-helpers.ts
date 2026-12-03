import type { CategoryData, MenuItemData } from "./types";

export function allItems(menu: CategoryData[]): MenuItemData[] {
  return menu.flatMap((c) => c.items);
}

export function findItem(menu: CategoryData[], slug: string): MenuItemData | undefined {
  return allItems(menu).find((i) => i.slug === slug);
}

/** True when a category has at least one dish with a real photo or cut-out. */
export function hasPhoto(items: MenuItemData[]): boolean {
  return items.some((i) => i.cutoutUrl || i.imageUrl);
}

/**
 * Picks a dish with a whole cut-out plate, trying the preferred slugs first, then any featured
 * whole plate, then any whole plate, never repeating one already used on the page.
 */
export function pickPlate(menu: CategoryData[], preferred: string[], used: Set<string>, within?: string): MenuItemData | undefined {
  const pool = within ? menu.find((c) => c.slug === within)?.items ?? [] : allItems(menu);
  const ok = (i: MenuItemData) => i.cutoutWhole && i.cutoutUrl && !used.has(i.slug);
  const pick =
    preferred.map((s) => pool.find((i) => i.slug === s)).find((i) => i && ok(i)) ??
    pool.find((i) => i.isFeatured && ok(i)) ??
    pool.find(ok) ??
    pool.find((i) => !used.has(i.slug) && (i.imageUrl || i.cutoutUrl)) ??
    pool[0];
  if (pick) used.add(pick.slug);
  return pick;
}

/**
 * Optional: dish slugs to prefer for each menu section's home tile and the hero carousel. Empty means
 * the first dish with a photo is used. Fill in once the restaurant's menu and photos are added, e.g.
 *   category: { grills: ["mixed-grill"], drinks: ["fresh-lemon-mint"] }
 */
export const PLATE_PREFERENCES = {
  /**
   * Order of the menu sections in the home page's photo grid (the first gets the big tile, the sixth the
   * wide one). Sections not listed follow in menu order. The menu page keeps the menu's own order.
   */
  homeOrder: ["rice-biriyani", "breakfast", "chicken", "beef-mutton", "seafood", "kothu-porotta", "fried-rice-noodles", "vegetarian", "snacks", "hot-beverages", "sandwich"],
  category: {
    "hot-beverages": ["coffee", "tea"],
    breakfast: ["masala-dosa", "appam", "puttu"],
    // Not "Meals": the hero carousel and the home tile show a biryani for this section.
    "rice-biriyani": ["chicken-biriyani", "mutton-biriyani", "beef-biriyani"],
    chicken: ["butter-chicken", "chicken-chilly", "chicken-masala"],
    "beef-mutton": ["mutton-masala", "beef-curry", "mutton-curry"],
    seafood: ["fish-fry", "prawn-masala", "fish-masala"],
    vegetarian: ["paneer-butter-masala", "gopi-chilly", "chana-masala"],
    "fried-rice-noodles": ["noodles-chicken", "fried-rice-chicken"],
    "kothu-porotta": ["kothu-porotta-chicken"],
    sandwich: ["shuk-shuka-jubin"],
    snacks: ["vada", "banana-fry"],
  } as Record<string, string[]>,
};
