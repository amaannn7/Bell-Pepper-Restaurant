import { Barlow, Barlow_Condensed, Cairo } from "next/font/google";

/**
 * Bell Pepper type: Barlow Condensed for headings (bold condensed capitals, like "RESTAURANT" in the
 * logo and the section labels on the menu board), Barlow for body and UI. Arabic: Cairo for both
 * (heavy weights for headings, regular for text).
 */
export const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-condensed",
  display: "swap",
});
export const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-barlow", display: "swap" });
export const cairo = Cairo({ subsets: ["arabic"], weight: ["400", "500", "600", "700", "800"], variable: "--font-cairo", display: "swap" });

export const latinFonts = `${barlowCondensed.variable} ${barlow.variable}`;
export const arabicFonts = `${cairo.variable}`;
