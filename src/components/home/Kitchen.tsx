import Link from "next/link";
import { IconArrow } from "@/components/ui/Icons";

type Step = { title: string; text: string };

/** "How to order": three numbered cards with big condensed numerals and a black top rule. */
export function Kitchen({ eyebrow, title, pillars, more }: { eyebrow: string; title: string; pillars: Step[]; more: { href: string; label: string } }) {
  return (
    <section className="py-20 lg:py-28" aria-labelledby="kitchen-title">
      <div className="mx-auto max-w-[var(--container-site)] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal className="eyebrow">
              {eyebrow}
            </p>
            <h2 data-reveal id="kitchen-title" className="font-display text-display mt-5 max-w-[16ch] text-ink [text-wrap:balance]">
              {title}
            </h2>
          </div>
          <Link data-reveal href={more.href} className="btn btn-dark action shrink-0 self-start md:self-auto">
            {more.label} <IconArrow size={17} />
          </Link>
        </div>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {pillars.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              style={{ transitionDelay: `${i * 90}ms` }}
              className={`relative overflow-hidden rounded-[14px] border-t-[6px] border-ink p-7 sm:p-8 ${i === 1 ? "bg-board" : "bg-card"}`}
            >
              <span className="font-display block text-[5.5rem] leading-[0.8] text-tag tabular-nums" aria-hidden>
                {i + 1}
              </span>
              <h3 className="font-dish mt-6 text-[1.6rem] uppercase leading-tight text-ink rtl:normal-case">{p.title}</h3>
              <p className={`mt-3 max-w-[40ch] ${i === 1 ? "text-ink/80" : "text-muted"}`}>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
