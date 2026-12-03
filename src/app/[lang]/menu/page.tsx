import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { href, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getContent, getMenu, getSettings, t } from "@/lib/data";
import { IconArrow, IconClock, IconCutlery, IconPin, IconWhatsApp } from "@/components/ui/Icons";
import { alt, siteImages } from "@/content/brand";
import { waLink } from "@/lib/whatsapp";
import { jsonLd, pageMetadata, siteUrl } from "@/lib/seo";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { PageHero } from "@/components/site/PageHero";

export async function generateMetadata({ params }: PageProps<"/[lang]/menu">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({
    locale: lang,
    path: "/menu",
    title: lang === "ar" ? "قائمة الطعام" : "Menu",
    description:
      lang === "ar"
        ? "قائمة مطعم أبراج المدينة لتقديم الوجبات (Bell Pepper) في حي البديعة بالرياض، مع الأسعار. جهّز طلبك وأرسله عبر واتساب."
        : "The Bell Pepper Restaurant menu with prices, in Al Badiah, Riyadh. Build your order and send it on WhatsApp.",
  });
}

export default async function MenuPage({ params }: PageProps<"/[lang]/menu">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [menu, content, settings] = await Promise.all([getMenu(), getContent(), getSettings()]);
  const hasDishes = menu.some((c) => c.items.length > 0);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: lang === "ar" ? `قائمة ${settings.nameAr}` : `${settings.nameEn} menu`,
    url: `${siteUrl}/${lang}/menu`,
    inLanguage: lang,
    hasMenuSection: menu.map((c) => ({
      "@type": "MenuSection",
      name: lang === "ar" ? c.nameAr : c.nameEn,
      hasMenuItem: c.items.map((i) => ({
        "@type": "MenuItem",
        name: lang === "ar" && i.nameAr ? i.nameAr : i.nameEn,
        description: (lang === "ar" ? i.descriptionAr : i.descriptionEn) || undefined,
        image: i.imageUrl ? `${siteUrl}${i.imageUrl.startsWith("/") ? i.imageUrl : `/${i.imageUrl}`}` : undefined,
        offers: i.variants
          .filter((v) => v.priceHalalas != null)
          .map((v) => ({
            "@type": "Offer",
            price: ((v.priceHalalas as number) / 100).toFixed(2),
            priceCurrency: "SAR",
            ...(v.nameEn ? { name: lang === "ar" && v.nameAr ? v.nameAr : v.nameEn } : {}),
          })),
      })),
    })),
  };

  return (
    <>
      {hasDishes ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} /> : null}
      <PageHero
        eyebrow={dict.nav.menu}
        title={t(content, "menu.title", lang)}
        text={t(content, "menu.text", lang)}
        image={siteImages.pages.menu.src}
        imageAlt={alt(siteImages.pages.menu, lang)}
        compact
      >
        {settings.buffetEnabled ? (
          <Link
            href={`${href(lang)}#buffet`}
            className="glass group flex max-w-md flex-col gap-2.5 rounded-[22px] p-4 text-white/85 backdrop-blur transition-colors hover:bg-black/60 sm:inline-flex sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-1 sm:rounded-full sm:px-5 sm:py-3"
          >
            <span className="flex items-center justify-between gap-3 sm:contents">
              <span className="rounded-full bg-sand px-3 py-1 text-[0.8125rem] font-medium text-ink">{t(content, "buffet.title", lang)}</span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-sand sm:hidden" aria-hidden>
                <IconArrow size={16} />
              </span>
            </span>
            <span className="flex items-center gap-2 text-[0.95rem]">
              <IconClock size={16} className="shrink-0 text-sand" /> {t(content, "buffet.schedule", lang)}
            </span>
            <span className="text-[0.95rem] font-medium text-white">
              {dict.buffet.adult} {t(content, "buffet.adultPrice", lang)} · {dict.buffet.kids} {t(content, "buffet.kidsPrice", lang)}
            </span>
            <IconArrow size={16} className="hidden text-sand transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 sm:block" />
          </Link>
        ) : null}
      </PageHero>
      {hasDishes ? (
        <MenuExplorer locale={lang} dict={dict} menu={menu} note={t(content, "menu.note", lang)} />
      ) : (
        /* No dishes yet (none are published; the restaurant adds them in the admin). */
        <section className="px-5 py-20 sm:px-8 lg:py-28">
          <div className="card mx-auto max-w-2xl px-6 py-14 text-center sm:px-12">
            <IconCutlery size={44} className="mx-auto text-ink" />
            <h2 className="font-display text-display mt-6 text-ink">{dict.common.menuSoonTitle}</h2>
            <p className="mx-auto mt-4 max-w-[40ch] text-lg text-muted">{dict.common.menuSoonText}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              {settings.whatsapp ? (
                <a href={waLink(settings.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn-dark action">
                  <IconWhatsApp size={17} /> {dict.common.whatsapp}
                </a>
              ) : null}
              <a href={settings.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline action">
                <IconPin size={17} /> {dict.common.directions}
              </a>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
