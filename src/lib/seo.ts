import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import type { SiteSettingsData } from "./types";
import { brand } from "@/content/brand";
import { settingsDefaults } from "@/content/settings-defaults";

/**
 * The site's public address. Accepts "example.com" as well as "https://example.com" (adds https://),
 * falls back to the production address Vercel provides, and never throws on a bad value.
 */
function resolveSiteUrl(): string {
  const candidates = [process.env.NEXT_PUBLIC_SITE_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL, process.env.VERCEL_URL];
  for (const raw of candidates) {
    const v = (raw ?? "").trim().replace(/^["']|["']$/g, "");
    if (!v) continue;
    try {
      const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
      return u.origin;
    } catch {
      // try the next candidate
    }
  }
  return "http://localhost:3000";
}
export const siteUrl = resolveSiteUrl();
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const pages = ["", "/menu", "/order", "/catering", "/book-meeting", "/about", "/contact"] as const;

export function pageMetadata(opts: {
  locale: Locale;
  path: (typeof pages)[number];
  title: string;
  description: string;
  image?: string;
  /** false keeps this page out of search results (e.g. catering while it is switched off). */
  index?: boolean;
}): Metadata {
  const { locale, path, title, description } = opts;
  const url = `${siteUrl}/${locale}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: `${siteUrl}/en${path}`, ar: `${siteUrl}/ar${path}`, "x-default": `${siteUrl}/en${path}` },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: locale === "ar" ? settingsDefaults.nameAr : settingsDefaults.nameEn,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
      images: [{ url: opts.image ?? "/og-image.jpg", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description },
    robots: allowIndexing && opts.index !== false ? { index: true, follow: true } : { index: false, follow: false },
  };
}

/** Serialises JSON-LD safely for a <script> tag. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/**
 * schema.org Restaurant data, built only from the restaurant details in the admin. Fields that are not
 * set yet (phone, hours, rating, socials) are left out rather than guessed. No cuisine is stated
 * because none is published.
 */
export function restaurantSchema(settings: SiteSettingsData, locale: Locale, hasMenu: boolean) {
  const sameAs = Object.values(settings.socials).filter((u) => u.startsWith("http"));
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}/#restaurant`,
    name: settings.nameEn,
    alternateName: settings.nameAr,
    url: `${siteUrl}/${locale}`,
    ...(settings.phone ? { telephone: settings.phone } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    image: `${siteUrl}/og-image.jpg`,
    logo: `${siteUrl}${brand.logo.src}`,
    ...(hasMenu ? { menu: `${siteUrl}/${locale}/menu`, hasMenu: `${siteUrl}/${locale}/menu` } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: locale === "ar" ? settings.addressAr : settings.addressEn,
      addressLocality: "Riyadh",
      addressRegion: "Riyadh Region",
      addressCountry: "SA",
    },
    geo: { "@type": "GeoCoordinates", latitude: brand.geo.latitude, longitude: brand.geo.longitude },
    hasMap: settings.mapsUrl,
    ...(settings.hours.length
      ? {
          openingHoursSpecification: settings.hours
            .filter((h) => !h.closed)
            .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: DAY_NAMES[h.day], opens: h.open, closes: h.close })),
        }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
    ...(settings.googleRating != null && settings.googleReviewCount != null
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: settings.googleRating, reviewCount: settings.googleReviewCount } }
      : {}),
  };
}
