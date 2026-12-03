import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getContent, getSettings, t } from "@/lib/data";
import { alt, siteImages } from "@/content/brand";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { EditorialBlocks } from "@/components/about/EditorialBlocks";
import { VisitBlock } from "@/components/site/VisitBlock";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({
    locale: lang,
    path: "/about",
    title: lang === "ar" ? "من نحن" : "About Us",
    description:
      lang === "ar"
        ? "مطعم أبراج المدينة لتقديم الوجبات (Bell Pepper Restaurant) في حي البديعة بالرياض: القائمة والموقع وطرق التواصل."
        : "Bell Pepper Restaurant in Al Badiah, Riyadh: the menu, the location and how to reach us.",
  });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [content, settings] = await Promise.all([getContent(), getSettings()]);
  const c = (k: string) => t(content, k, lang);
  const blocks = (["menu", "dining", "gather"] as const).map((k, i) => {
    const { image, inset } = siteImages.about[i];
    return { title: c(`about.${k}.title`), text: c(`about.${k}.text`), image: image.src, alt: alt(image, lang), inset: { src: inset.src, alt: alt(inset, lang) } };
  });

  return (
    <>
      <PageHero eyebrow={c("about.eyebrow")} title={c("about.title")} text={c("about.intro")} image={siteImages.pages.about.src} imageAlt={alt(siteImages.pages.about, lang)} />
      <section className="pb-24 pt-20 lg:pb-32 lg:pt-28">
        <EditorialBlocks blocks={blocks} />
      </section>
      <section className="pb-20 lg:pb-28">
        <VisitBlock locale={lang} dict={dict} settings={settings} title={c("home.visit.title")} text={c("home.visit.text")} />
      </section>
    </>
  );
}
