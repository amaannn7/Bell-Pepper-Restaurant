import type { MetadataRoute } from "next";
import { getSettings } from "@/lib/data";
import { pages, siteUrl } from "@/lib/seo";

/** Catering and meeting pages are listed only while catering is switched on in the admin. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const settings = await getSettings();
  const listed = pages.filter((p) => settings.cateringEnabled || (p !== "/catering" && p !== "/book-meeting"));
  return listed.flatMap((path) =>
    (["en", "ar"] as const).map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      changeFrequency: path === "/menu" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : path === "/menu" ? 0.9 : 0.7,
      alternates: { languages: { en: `${siteUrl}/en${path}`, ar: `${siteUrl}/ar${path}` } },
    })),
  );
}
