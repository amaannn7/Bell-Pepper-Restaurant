import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { href, isLocale, pick } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getContent, getGallery, getMenu, getReviews, getSettings, t } from "@/lib/data";
import { formatPrice, lowestPrice } from "@/lib/money";
import { allItems, PLATE_PREFERENCES } from "@/lib/menu-helpers";
import { jsonLd, pageMetadata, restaurantSchema } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";
import type { MenuItemData } from "@/lib/types";
import { alt, siteImages } from "@/content/brand";
import { Hero } from "@/components/home/Hero";
import { Kitchen } from "@/components/home/Kitchen";
import { SignatureDishes } from "@/components/home/SignatureDishes";
import { CategoryGrid, type CategoryCard } from "@/components/home/CategoryGrid";
import { MenuBoard, type BoardSection } from "@/components/home/MenuBoard";
import { BuffetSection } from "@/components/home/BuffetSection";
import { Gallery } from "@/components/home/Gallery";
import { Reviews } from "@/components/home/Reviews";
import { CateringBand } from "@/components/home/CateringBand";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { VisitBlock } from "@/components/site/VisitBlock";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const content = await getContent();
  return {
    ...pageMetadata({ locale: lang, path: "", title: t(content, "seo.home.title", lang), description: t(content, "seo.home.description", lang) }),
    title: { absolute: t(content, "seo.home.title", lang) },
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const [menu, content, settings, gallery, reviews] = await Promise.all([getMenu(), getContent(), getSettings(), getGallery(), getReviews()]);
  const c = (key: string) => t(content, key, lang);
  const items = allItems(menu);
  const name = (i: { nameEn: string; nameAr: string }) => (lang === "ar" && i.nameAr ? i.nameAr : i.nameEn);
  const priceLabel = (i: MenuItemData) => {
    const low = lowestPrice(i.variants);
    return low == null ? dict.common.priceOnRequest : `${i.variants.length > 1 ? `${dict.common.from} ` : ""}${formatPrice(low, lang)}`;
  };
  const featured = items.filter((i) => i.isFeatured && i.isAvailable);
  const cards: CategoryCard[] = menu
    .filter((cat) => cat.items.length)
    .map((cat) => {
      const prefs = PLATE_PREFERENCES.category[cat.slug] ?? [];
      const withPhoto = prefs.map((s) => cat.items.find((i) => i.slug === s && i.imageUrl)).find(Boolean) ?? cat.items.find((i) => i.imageUrl);
      return {
        slug: cat.slug,
        name: pick(cat, "name", lang),
        description: pick(cat, "description", lang),
        count: `${cat.items.length} ${dict.menu.dishes}`,
        href: href(lang, `/menu#${cat.slug}`),
        image: withPhoto?.imageUrl ?? null,
      };
    });

  // Menu board (used while no section has a dish photo): each section with its first few dishes.
  const BOARD_ROWS = 3;
  const board: BoardSection[] = menu
    .filter((cat) => cat.items.length)
    .map((cat) => {
      const rest = cat.items.length - BOARD_ROWS;
      return {
        slug: cat.slug,
        name: pick(cat, "name", lang),
        href: href(lang, `/menu#${cat.slug}`),
        more: rest > 0 ? (lang === "ar" ? `+ ${rest} أطباق أخرى` : `+ ${rest} more`) : null,
        // Priced dishes first, so a section never opens with "price on request" rows.
        items: [...cat.items.filter((i) => lowestPrice(i.variants) != null), ...cat.items.filter((i) => lowestPrice(i.variants) == null)].slice(0, BOARD_ROWS).map((i) => ({ id: i.id, name: name(i), price: priceLabel(i) })),
      };
    });
  const anyCategoryPhoto = cards.some((c) => c.image);

  // Hero carousel: one dish from each menu section (not the featured ones, which have their own section).
  const featuredSlugs = new Set(featured.slice(0, 6).map((i) => i.slug));
  const signatures = menu
    .map((cat) => {
      const prefs = PLATE_PREFERENCES.category[cat.slug] ?? [];
      return (
        prefs.map((s) => cat.items.find((i) => i.slug === s && i.imageUrl && i.isAvailable && !featuredSlugs.has(i.slug))).find(Boolean) ??
        cat.items.find((i) => i.imageUrl && i.isAvailable && !featuredSlugs.has(i.slug))
      );
    })
    .filter((i): i is MenuItemData => !!i)
    .slice(0, 8)
    .map((i) => ({
      slug: i.slug,
      name: name(i),
      text: (lang === "ar" && i.descriptionAr ? i.descriptionAr : i.descriptionEn) ?? "",
      price: priceLabel(i),
      image: i.imageUrl!,
      href: href(lang, `/menu#${menu.find((c) => c.items.includes(i))?.slug ?? ""}`),
    }));

  const schema = restaurantSchema(settings, lang, items.length > 0);
  const hero = siteImages.hero[lang];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <Hero
        eyebrow={c("home.hero.eyebrow")}
        title={c("home.hero.title")}
        intro={c("home.hero.intro")}
        image={hero.src}
        imageAlt={alt(hero, lang)}
        menu={{ href: href(lang, "/menu"), label: dict.common.viewMenu }}
        whatsapp={
          settings.whatsapp
            ? { href: waLink(settings.whatsapp, lang === "ar" ? "مرحباً، أود تقديم طلب." : "Hello, I would like to place an order."), label: dict.common.orderWhatsApp }
            : null
        }
        visit={{ href: settings.mapsUrl, label: dict.common.visitLocation }}
        sticker={items.length ? { big: String(items.length), small: dict.menu.dishes } : null}
        strip={menu.filter((cat) => cat.items.length).map((cat) => ({ label: pick(cat, "name", lang), href: href(lang, `/menu#${cat.slug}`) }))}
        signatures={signatures}
        carouselLabels={{ title: dict.common.signature, view: dict.common.viewInMenu, previous: dict.common.previous, next: dict.common.next }}
      />

      {featured.length ? (
        <SignatureDishes
          locale={lang}
          eyebrow={c("home.featured.eyebrow")}
          title={c("home.featured.title")}
          text={c("home.featured.text")}
          items={featured}
          menuHref={href(lang, "/menu")}
          labels={{ add: dict.menu.add, added: dict.menu.added, priceOnRequest: dict.common.priceOnRequest, from: dict.common.from, unavailable: dict.common.unavailable, fullMenu: dict.common.viewMenu }}
        />
      ) : null}

      {cards.length && anyCategoryPhoto ? (
        <CategoryGrid eyebrow={c("home.categories.eyebrow")} title={c("home.categories.title")} text={c("home.categories.text")} cards={cards} />
      ) : board.length ? (
        <MenuBoard
          eyebrow={c("home.categories.eyebrow")}
          title={c("home.categories.title")}
          text={c("home.categories.text")}
          sections={board}
          cta={{ href: href(lang, "/menu"), label: dict.common.viewMenu }}
        />
      ) : null}

      <Kitchen
        eyebrow={c("home.story.eyebrow")}
        title={c("home.story.title")}
        pillars={[1, 2, 3].map((n) => ({ title: c(`home.story.${n}.title`), text: c(`home.story.${n}.text`) }))}
        more={{ href: href(lang, "/about"), label: dict.common.ourStory }}
      />

      {settings.buffetEnabled ? (
        <BuffetSection
          eyebrow={c("buffet.eyebrow")}
          title={c("buffet.title")}
          schedule={c("buffet.schedule")}
          adult={{ price: c("buffet.adultPrice"), regular: c("buffet.adultRegular") }}
          kids={{ price: c("buffet.kidsPrice"), regular: c("buffet.kidsRegular") }}
          kidsAge={c("buffet.kidsAge")}
          note={c("buffet.note")}
          labels={{ adult: dict.buffet.adult, kids: dict.buffet.kids, regular: dict.buffet.regular, directions: dict.common.directions, whatsapp: dict.common.whatsapp }}
          groups={(["salad", "starters", "bbq", "main", "desserts"] as const).map((k) => ({
            title: dict.buffet[k],
            items: c(`buffet.${k}`).split("\n").map((x) => x.trim()).filter(Boolean),
          }))}
          directions={settings.mapsUrl}
          whatsapp={waLink(settings.whatsapp, lang === "ar" ? "مرحباً، أود الاستفسار عن بوفيه الغداء." : "Hello, I would like to ask about the lunch buffet.")}
          image={siteImages.buffet.src}
        />
      ) : null}


      <section id="reviews" className="scroll-mt-24 py-10 lg:py-14">
        <Reviews
          reviews={reviews}
          eyebrow={c("home.reviews.eyebrow")}
          title={c("home.reviews.title")}
          emptyText={c("home.reviews.empty")}
          mapsUrl={settings.mapsUrl}
          readLabel={dict.common.readReviews}
          rating={settings.googleRating}
          ratingCount={settings.googleReviewCount}
          checkedOn={settings.ratingCheckedOn}
          locale={lang}
        />
      </section>

      {settings.cateringEnabled ? (
        <CateringBand
          eyebrow={dict.nav.catering}
          title={c("catering.cta.title")}
          text={c("catering.cta.text")}
          cta={{ href: href(lang, "/catering#quote"), label: dict.common.requestQuote }}
          secondary={{ href: href(lang, "/book-meeting"), label: dict.nav.meeting }}
          image={siteImages.cateringBand.src}
          imageAlt={alt(siteImages.cateringBand, lang)}
        />
      ) : null}

      {gallery.length ? (
        <section className="py-20 lg:py-28" aria-labelledby="gallery-title">
          <div className="mx-auto max-w-[var(--container-site)] px-5 sm:px-8">
            <SectionTitle id="gallery-title" eyebrow={c("home.gallery.eyebrow")} title={c("home.gallery.title")} />
            <Gallery images={gallery} locale={lang} />
          </div>
        </section>
      ) : null}

      <section className="pb-20 pt-4 lg:pb-28">
        <VisitBlock locale={lang} dict={dict} settings={settings} title={c("home.visit.title")} text={c("home.visit.text")} />
      </section>
    </>
  );
}
