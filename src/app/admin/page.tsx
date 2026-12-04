import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

/** Admin pages read the session on every request; they block instead of streaming a shell. */
export const instant = false;

export const metadata: Metadata = { title: "Overview" };

const LABELS: Record<string, string> = {
  whatsapp: "WhatsApp number for orders (ordering is switched off until it is added)",
  phone: "Phone number",
  hours: "Opening hours (every day 6 AM to midnight is a placeholder)",
  addressEn: "Street address (only the district, Al Badiah, is known)",
  menu: "Prices for Beef Curry, Beef Masala, Beef Fry and Unniyappam (shown as \"price on request\"), and the restaurant's own dish photos",
  socials: "Social media links (Instagram, TikTok, Snapchat...)",
  "socials.facebook": "Facebook link",
  deliveryEnabled: "Whether the restaurant delivers",
  deliveryFeeHalalas: "Delivery fee",
  email: "Email address",
};

export default async function Overview({ searchParams }: PageProps<"/admin">) {
  const admin = await requireAdmin();
  const sp = await searchParams;
  const [newCount, items, unavailable, noPhoto, settings, recent, reviews] = await Promise.all([
    db().enquiry.count({ where: { status: "NEW" } }),
    db().menuItem.count({ where: { isActive: true } }),
    db().menuItem.count({ where: { isActive: true, isAvailable: false } }),
    db().menuItem.count({ where: { isActive: true, imageUrl: null } }),
    db().siteSettings.findUnique({ where: { id: 1 } }),
    db().enquiry.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    db().review.count({ where: { isActive: true } }),
  ]);
  const todo = settings?.unconfirmed ?? [];
  const stats = [
    { n: newCount, l: "New enquiries", h: "/admin/enquiries?status=NEW", hot: newCount > 0 },
    { n: items, l: "Dishes on the menu", h: "/admin/menu" },
    { n: unavailable, l: "Marked unavailable", h: "/admin/menu" },
    { n: reviews, l: "Reviews shown", h: "/admin/reviews" },
  ];
  return (
    <div className="grid gap-8">
      <header>
        <p className="text-[0.875rem] text-muted">Welcome, {admin.name}</p>
        <h1 className="font-display mt-1 text-3xl uppercase">Overview</h1>
        {sp.denied ? <p className="mt-3 text-danger">That section is only available to owners.</p> : null}
      </header>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.l}
            href={s.h}
            className={`rounded-[16px] border p-4 transition-colors sm:p-5 ${s.hot ? "border-gold/60 bg-gold/[0.08] hover:border-gold" : "border-line bg-ink-2/70 hover:border-ivory/30"}`}
          >
            <p className={`font-display text-3xl sm:text-4xl ${s.hot ? "text-gold" : "text-ivory"}`}>{s.n}</p>
            <p className="mt-1 text-[0.875rem] text-sand sm:text-[0.9375rem]">{s.l}</p>
          </Link>
        ))}
      </div>
      {todo.length ? (
        <section className="rounded-[16px] border border-line bg-ink-2/70 p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-lg uppercase">Please confirm</h2>
            <Link href="/admin/settings" className="action link-underline text-gold">
              Open restaurant details
            </Link>
          </div>
          <p className="meta mt-1 max-w-2xl">Details still waiting for the restaurant&apos;s confirmation. Until they are filled in, the website hides them or marks them as to be confirmed.</p>
          <ul className="mt-4 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
            {todo.map((k) => (
              <li key={k} className="flex gap-3 text-[0.9375rem] text-sand">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {LABELS[k] ?? k}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {noPhoto ? (
        <p className="text-[0.9375rem] text-sand">
          {noPhoto} {noPhoto === 1 ? "dish has" : "dishes have"} no photo yet.{" "}
          <Link href="/admin/menu?filter=nophoto" className="link-underline text-gold">
            Add photos
          </Link>
        </p>
      ) : null}
      <section>
        <div className="flex items-baseline justify-between border-b border-line pb-2">
          <h2 className="font-display text-lg uppercase">Latest enquiries</h2>
          <Link href="/admin/enquiries" className="action link-underline inline-flex min-h-11 items-center text-gold">
            All enquiries
          </Link>
        </div>
        {recent.length ? (
          <ul className="divide-y divide-line border-b border-line">
            {recent.map((e) => (
              <li key={e.id}>
                <Link href={`/admin/enquiries/${e.id}`} className="flex flex-wrap items-center justify-between gap-3 px-1 py-3 hover:bg-ivory/[0.03]">
                  <span className="flex items-center gap-3">
                    <span className="rounded-full border border-line px-2 py-0.5 text-[0.75rem] uppercase tracking-wider text-sand">{e.type.toLowerCase()}</span>
                    <span className="text-ivory">{e.name}</span>
                  </span>
                  <span className="meta">
                    {e.status.toLowerCase()} · {e.createdAt.toLocaleString("en-GB", { timeZone: "Asia/Riyadh", dateStyle: "medium", timeStyle: "short" })}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="meta mt-4">No enquiries yet. WhatsApp orders and contact messages started on the website appear here.</p>
        )}
      </section>
    </div>
  );
}
