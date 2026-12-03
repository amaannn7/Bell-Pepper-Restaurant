import Link from "next/link";
import { IconArrow } from "@/components/ui/Icons";

export type BoardSection = { slug: string; name: string; href: string; more: string | null; items: { id: string; name: string; price: string }[] };

/**
 * The home page's menu: a yellow panel laid out like the restaurant's menu board, with a red tag for
 * each section, a few dishes with dotted leaders and prices, and a link to the rest of the section.
 */
export function MenuBoard({
  eyebrow,
  title,
  text,
  sections,
  cta,
}: {
  eyebrow: string;
  title: string;
  text: string;
  sections: BoardSection[];
  cta: { href: string; label: string };
}) {
  return (
    <section className="px-3 py-10 sm:px-4 lg:py-14" aria-labelledby="board-title">
      <div className="board mx-auto max-w-[1440px] overflow-hidden border-2 border-ink px-5 py-12 shadow-[8px_8px_0_var(--color-ink)] sm:px-10 lg:px-14 lg:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal className="eyebrow">
              {eyebrow}
            </p>
            <h2 data-reveal id="board-title" className="font-display text-display mt-5 text-ink">
              {title}
            </h2>
            {text ? (
              <p data-reveal className="mt-4 max-w-[52ch] text-lg text-ink/80">
                {text}
              </p>
            ) : null}
          </div>
          <Link data-reveal href={cta.href} className="btn btn-dark action shrink-0 self-start md:self-auto">
            {cta.label} <IconArrow size={17} />
          </Link>
        </div>

        <div className="mt-12 gap-x-12 sm:columns-2 lg:columns-3">
          {sections.map((s) => (
            <div key={s.slug} data-reveal className="mb-10 break-inside-avoid">
              <h3 className="eyebrow !text-[0.9375rem]">
                <Link href={s.href} className="hover:underline">
                  {s.name}
                </Link>
              </h3>
              <ul className="mt-4">
                {s.items.map((i) => (
                  <li key={i.id} className="board-rule flex items-baseline gap-2 border-b py-2 last:border-b-0">
                    <span className="font-dish min-w-0 text-[1.1rem] uppercase leading-tight rtl:normal-case">{i.name}</span>
                    <span className="board-rule min-w-4 flex-1 -translate-y-1 border-b-2 border-dotted" aria-hidden />
                    <span className="font-display shrink-0 text-[1.15rem] leading-none tabular-nums">{i.price}</span>
                  </li>
                ))}
              </ul>
              {s.more ? (
                <Link href={s.href} className="action mt-3 inline-flex items-center gap-2 text-[0.875rem] text-tag hover:text-ink">
                  {s.more} <IconArrow size={14} />
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
