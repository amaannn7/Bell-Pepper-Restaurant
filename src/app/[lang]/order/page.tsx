import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSettings } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/site/PageHero";
import { Checkout } from "@/components/order/Checkout";
import { alt, siteImages } from "@/content/brand";

export async function generateMetadata({ params }: PageProps<"/[lang]/order">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({
    locale: lang,
    path: "/order",
    title: lang === "ar" ? "اطلب أونلاين" : "Order Online",
    description:
      lang === "ar"
        ? "جهّز طلبك من قائمة مطعم أبراج المدينة لتقديم الوجبات (Bell Pepper) وأرسله عبر واتساب."
        : "Build your order from the Bell Pepper Restaurant menu and send it on WhatsApp.",
  });
}

export default async function OrderPage({ params }: PageProps<"/[lang]/order">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const settings = await getSettings();
  return (
    <>
      <PageHero eyebrow={dict.nav.order} title={dict.checkout.title} text={dict.checkout.lead} image={siteImages.pages.order.src} imageAlt={alt(siteImages.pages.order, lang)} compact />
      <div className="mx-auto max-w-[var(--container-site)] px-5 pb-24 pt-16 sm:px-8 lg:pt-20">
        <Checkout
          locale={lang}
          dict={dict}
          whatsapp={settings.whatsapp}
          restaurantName={lang === "ar" ? settings.nameAr : settings.nameEn}
          takeawayEnabled={settings.takeawayEnabled}
          deliveryEnabled={settings.deliveryEnabled}
          deliveryFeeHalalas={settings.deliveryFeeHalalas}
          deliveryNote={lang === "ar" ? settings.deliveryNoteAr : settings.deliveryNoteEn}
          mapsUrl={settings.mapsUrl}
        />
      </div>
    </>
  );
}
