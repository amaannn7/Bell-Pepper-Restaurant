import Image from "next/image";
import Link from "next/link";
import { IconArrow, IconPin, IconWhatsApp } from "@/components/ui/Icons";
import { SignatureCarousel, type Signature } from "./SignatureCarousel";

/**
 * Bell Pepper home hero: a black band with a big condensed headline on the start side and a framed
 * photo (yellow block behind it, red sticker with the dish count) on the end side. Under it, a yellow
 * strip scrolls the menu's section names, like the restaurant's menu board.
 */
export function Hero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  menu,
  whatsapp,
  visit,
  sticker,
  strip,
  signatures,
  carouselLabels,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  menu: { href: string; label: string };
  /** Hidden until the restaurant's WhatsApp number is set. */
  whatsapp: { href: string; label: string } | null;
  visit: { href: string; label: string };
  /** e.g. { big: "100", small: "dishes" }; hidden when the menu is empty. */
  sticker: { big: string; small: string } | null;
  /** Menu section names for the yellow strip; hidden when empty. */
  strip: { label: string; href: string }[];
  signatures: Signature[];
  carouselLabels: { title: string; view: string; previous: string; next: string };
}) {
  const loop = [...strip, ...strip];
  return (
    <section className="band-dark relative overflow-hidden">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 pb-14 pt-32 sm:px-10 lg:min-h-[min(100svh,900px)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-14 lg:pb-20 lg:pt-36">
        <div className="relative z-10 max-w-[680px]">
          <p className="rise-fade eyebrow">{eyebrow}</p>
          <h1 className="rise font-display text-hero mt-6 text-white [text-wrap:balance]">{title}</h1>
          <span className="rise-fade mt-7 block h-1.5 w-24 rounded-full bg-sand [animation-delay:80ms]" aria-hidden />
          <p className="rise-fade mt-7 max-w-[44ch] text-lg text-white/85 [animation-delay:120ms]">{intro}</p>
          <div className="rise-fade mt-9 flex flex-wrap items-center gap-4 [animation-delay:200ms]">
            <Link href={menu.href} className="btn btn-sand action">
              {menu.label} <IconArrow size={17} />
            </Link>
            {whatsapp ? (
              <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost action">
                <IconWhatsApp size={18} /> {whatsapp.label}
              </a>
            ) : null}
          </div>
          <a
            href={visit.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rise-fade group mt-10 inline-flex items-center gap-3 text-white/80 transition-colors [animation-delay:280ms] hover:text-sand"
          >
            <IconPin size={18} className="text-pepper" />
            <span className="link-underline">{visit.label}</span>
          </a>
        </div>

        <div className="rise-fade relative mx-auto w-full max-w-[520px] [animation-delay:150ms] lg:me-0">
          <span className="absolute inset-0 translate-x-4 translate-y-4 rounded-[16px] bg-sand rtl:-translate-x-4" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-ink-3">
            <Image src={image} alt={imageAlt} fill loading="eager" fetchPriority="high" sizes="(max-width: 1024px) 92vw, 520px" quality={85} className="hero-zoom object-cover" />
          </div>
          {sticker ? (
            <span className="absolute -top-6 end-[-0.5rem] grid h-28 w-28 rotate-[-10deg] place-items-center rounded-full bg-tag text-center text-white shadow-[4px_4px_0_rgb(0_0_0/0.35)] sm:-end-6 sm:h-32 sm:w-32">
              <span>
                <span className="font-display block text-[2.6rem] leading-none sm:text-[3rem]">{sticker.big}</span>
                <span className="action mt-1 block text-[0.8rem] sm:text-[0.875rem]">{sticker.small}</span>
              </span>
            </span>
          ) : null}
          {signatures.length ? (
            <div className="absolute -bottom-8 start-[-2rem] hidden xl:block">
              <SignatureCarousel items={signatures} labels={carouselLabels} />
            </div>
          ) : null}
        </div>
      </div>

      {strip.length ? (
        <div className="marquee relative overflow-hidden border-y-2 border-ink bg-board py-3 text-ink" style={{ ["--marquee-duration" as string]: `${Math.max(30, strip.length * 5)}s` }}>
          <div className="marquee-track flex w-max items-center">
            {loop.map((s, i) => (
              <Link
                key={`${s.href}-${i}`}
                href={s.href}
                aria-hidden={i >= strip.length ? true : undefined}
                tabIndex={i >= strip.length ? -1 : undefined}
                className="font-display flex items-center gap-6 px-3 text-[1.35rem] leading-none hover:text-tag sm:text-[1.6rem]"
              >
                {s.label}
                <span className="block h-2.5 w-2.5 rotate-45 bg-tag" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
