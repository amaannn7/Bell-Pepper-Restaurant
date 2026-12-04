import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatPrice } from "@/lib/money";
import { toggleMenuFlag } from "../actions";

/** Admin pages read the session on every request; they block instead of streaming a shell. */
export const instant = false;

export const metadata: Metadata = { title: "Dishes" };

type Tone = "status" | "highlight";

/**
 * One-click switch for a dish flag. Normal states stay quiet (Available, Shown); the states worth
 * noticing stand out: Unavailable and Hidden in red, Featured and Popular in yellow.
 */
function Flag({ id, flag, on, onLabel, offLabel, tone }: { id: string; flag: string; on: boolean; onLabel: string; offLabel: string; tone: Tone }) {
  const label = on ? onLabel : offLabel;
  const style =
    tone === "status"
      ? on
        ? "border-line text-sand hover:border-ivory/40 hover:text-ivory"
        : "border-danger/70 bg-danger/10 text-danger hover:border-danger"
      : on
        ? "border-gold/60 bg-gold/10 text-gold hover:border-gold"
        : "border-line text-muted hover:border-ivory/40 hover:text-ivory";
  const dot = tone === "status" ? (on ? "bg-ok" : "bg-danger") : on ? "bg-gold" : "border border-current";
  return (
    <form action={toggleMenuFlag}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="flag" value={flag} />
      <button
        type="submit"
        aria-pressed={on}
        title={`Click to change to "${on ? offLabel : onLabel}"`}
        className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-2 text-[0.75rem] transition-colors sm:px-2.5 sm:text-[0.8125rem] ${style}`}
      >
        <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${dot}`} />
        {label}
      </button>
    </form>
  );
}

const FILTERS = [
  { key: "", label: "All dishes" },
  { key: "nophoto", label: "No photo" },
  { key: "unavailable", label: "Unavailable" },
  { key: "hidden", label: "Hidden" },
  { key: "featured", label: "Featured" },
] as const;

export default async function MenuAdmin({ searchParams }: PageProps<"/admin/menu">) {
  await requireAdmin();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const filter = FILTERS.find((f) => f.key && f.key === sp.filter)?.key ?? "";
  const filterWhere =
    filter === "nophoto"
      ? { imageUrl: null }
      : filter === "unavailable"
        ? { isAvailable: false }
        : filter === "hidden"
          ? { isActive: false }
          : filter === "featured"
            ? { isFeatured: true }
            : {};
  const [categories, counts] = await Promise.all([
    db().category.findMany({
      orderBy: { sortOrder: "asc" },
      include: {
        items: {
          where: { ...(q ? { OR: [{ nameEn: { contains: q, mode: "insensitive" } }, { nameAr: { contains: q } }] } : {}), ...filterWhere },
          orderBy: { sortOrder: "asc" },
          include: { variants: { orderBy: { sortOrder: "asc" } } },
        },
      },
    }),
    Promise.all([
      db().menuItem.count(),
      db().menuItem.count({ where: { imageUrl: null } }),
      db().menuItem.count({ where: { isAvailable: false } }),
      db().menuItem.count({ where: { isActive: false } }),
      db().menuItem.count({ where: { isFeatured: true } }),
    ]),
  ]);
  const countFor: Record<string, number> = { "": counts[0], nophoto: counts[1], unavailable: counts[2], hidden: counts[3], featured: counts[4] };
  const shown = categories.filter((c) => c.items.length);
  const total = shown.reduce((n, c) => n + c.items.length, 0);
  const href = (patch: { filter?: string; q?: string }) => {
    const p = new URLSearchParams();
    const f = "filter" in patch ? patch.filter : filter;
    const qq = "q" in patch ? patch.q : q;
    if (f) p.set("filter", f);
    if (qq) p.set("q", qq);
    return `/admin/menu${p.size ? `?${p}` : ""}`;
  };

  return (
    <div className="grid gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase">Dishes</h1>
          <p className="meta mt-1 max-w-xl">Tap a switch to change it; the website updates straight away. Open a dish to edit its name, prices or photo.</p>
          {sp.saved ? <p className="mt-2 text-ok">Dish added.</p> : null}
          {sp.deleted ? <p className="mt-2 text-ok">Dish deleted.</p> : null}
        </div>
        <Link href="/admin/menu/new" className="btn btn-gold action !min-h-11">
          Add dish
        </Link>
      </header>

      <div className="grid gap-3 rounded-[16px] border border-line bg-ink-2/70 p-3 sm:p-4">
        <form className="flex gap-2" action="/admin/menu">
          {filter ? <input type="hidden" name="filter" value={filter} /> : null}
          <input name="q" type="search" defaultValue={q} placeholder="Search by English or Arabic name" aria-label="Search dishes" className="input !min-h-11 flex-1" />
          <button className="btn btn-line action !min-h-11 shrink-0">Search</button>
        </form>
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
          {FILTERS.map((f) => (
            <Link
              key={f.key}
              href={href({ filter: f.key })}
              aria-current={filter === f.key ? "page" : undefined}
              className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-[0.8125rem] ${filter === f.key ? "border-gold bg-gold font-medium text-ink" : "border-line text-sand hover:text-ivory"}`}
            >
              {f.label} <span className={filter === f.key ? "opacity-70" : "text-muted"}>{countFor[f.key]}</span>
            </Link>
          ))}
        </div>
      </div>

      {shown.length > 1 ? (
        <nav aria-label="Jump to a category" className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1">
          {shown.map((c) => (
            <a key={c.id} href={`#${c.slug}`} className="shrink-0 whitespace-nowrap rounded-full bg-ivory/[0.05] px-3 py-1.5 text-[0.8125rem] text-sand hover:bg-ivory/10 hover:text-ivory">
              {c.nameEn} <span className="text-muted">{c.items.length}</span>
            </a>
          ))}
        </nav>
      ) : null}

      {q || filter ? (
        <p className="text-[0.9375rem] text-sand">
          {total} {total === 1 ? "dish" : "dishes"}
          {q ? <> matching &ldquo;{q}&rdquo;</> : null}
          {filter ? <> · {FILTERS.find((f) => f.key === filter)?.label.toLowerCase()}</> : null}.{" "}
          <Link href="/admin/menu" className="link-underline text-gold">
            Show all
          </Link>
        </p>
      ) : null}

      {shown.length ? (
        shown.map((c) => (
          <section key={c.id} id={c.slug} className="scroll-mt-6">
            <h2 className="flex items-baseline gap-2 border-b border-line pb-2">
              <span className="font-display text-lg uppercase">{c.nameEn}</span>
              <span className="text-[0.875rem] text-muted">{c.items.length}</span>
            </h2>
            <ul className="divide-y divide-line">
              {c.items.map((i) => (
                <li
                  key={i.id}
                  className={`grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 py-3 lg:grid-cols-[2.75rem_minmax(0,1fr)_9.5rem_auto_auto] lg:gap-x-5 ${i.isActive ? "" : "opacity-60"}`}
                >
                  <div className="relative h-11 w-11 overflow-hidden rounded-[10px] bg-ink-3">
                    {i.imageUrl ? (
                      <Image src={i.imageUrl} alt="" fill sizes="44px" className="object-cover" />
                    ) : (
                      <span className="grid h-full place-items-center text-muted" title="No photo yet">
                        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="5" width="18" height="14" rx="2" />
                          <circle cx="9" cy="10" r="1.6" />
                          <path d="m21 16-5-5-8 8" />
                        </svg>
                        <span className="sr-only">No photo</span>
                      </span>
                    )}
                  </div>
                  <Link href={`/admin/menu/${i.id}`} className="group min-w-0">
                    <span className="block truncate text-ivory group-hover:text-gold">{i.nameEn}</span>
                    <span className="block truncate text-[0.875rem] text-muted">
                      <bdi lang="ar">{i.nameAr}</bdi>
                      <span className="lg:hidden">
                        {" · "}
                        {i.variants.map((v) => `${v.nameEn ? `${v.nameEn} ` : ""}${v.priceHalalas == null ? "price on request" : formatPrice(v.priceHalalas, "en")}`).join(", ")}
                      </span>
                    </span>
                  </Link>
                  <span className="hidden text-end text-[0.875rem] tabular-nums text-sand lg:block">
                    {i.variants.map((v) => (
                      <span key={v.id} className="block">
                        {v.nameEn ? <span className="text-muted">{v.nameEn} </span> : null}
                        {v.priceHalalas == null ? <span className="text-muted">on request</span> : formatPrice(v.priceHalalas, "en")}
                      </span>
                    ))}
                  </span>
                  <div className="col-span-3 col-start-1 row-start-2 flex flex-wrap gap-1.5 lg:col-span-1 lg:col-start-auto lg:row-start-auto">
                    <Flag id={i.id} flag="isAvailable" on={i.isAvailable} onLabel="Available" offLabel="Unavailable" tone="status" />
                    <Flag id={i.id} flag="isActive" on={i.isActive} onLabel="Shown" offLabel="Hidden" tone="status" />
                    <Flag id={i.id} flag="isFeatured" on={i.isFeatured} onLabel="Featured" offLabel="Featured" tone="highlight" />
                    <Flag id={i.id} flag="isPopular" on={i.isPopular} onLabel="Popular" offLabel="Popular" tone="highlight" />
                  </div>
                  <Link
                    href={`/admin/menu/${i.id}`}
                    className="col-start-3 row-start-1 inline-flex min-h-10 items-center rounded-full border border-line px-3.5 text-[0.8125rem] text-sand hover:border-ivory/40 hover:text-ivory lg:col-start-auto lg:row-start-auto"
                  >
                    Edit
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        <p className="meta">No dishes match. <Link href="/admin/menu" className="link-underline text-gold">Show all dishes</Link></p>
      )}
    </div>
  );
}
