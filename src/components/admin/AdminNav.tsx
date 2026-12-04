"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/admin/actions";
import { services } from "@/content/services";

type NavLink = { href: string; label: string };

/** Sidebar sections. Catering appears only if the restaurant offers it (src/content/services.ts). */
function sections(role: "OWNER" | "EDITOR"): { title: string; links: NavLink[] }[] {
  return [
    { title: "Orders", links: [{ href: "/admin", label: "Overview" }, { href: "/admin/enquiries", label: "Enquiries" }] },
    {
      title: "Menu",
      links: [
        { href: "/admin/menu", label: "Dishes" },
        { href: "/admin/categories", label: "Categories" },
        ...(services.catering ? [{ href: "/admin/catering", label: "Catering packages" }] : []),
      ],
    },
    {
      title: "Website",
      links: [
        { href: "/admin/content", label: "Website text" },
        { href: "/admin/reviews", label: "Reviews" },
        { href: "/admin/gallery", label: "Gallery" },
      ],
    },
    {
      title: "Settings",
      links: [{ href: "/admin/settings", label: "Restaurant details" }, ...(role === "OWNER" ? [{ href: "/admin/users", label: "Admin users" }] : [])],
    },
  ];
}

export function AdminNav({ role }: { role: "OWNER" | "EDITOR" }) {
  const path = usePathname();
  const isOn = (href: string) => (href === "/admin" ? path === "/admin" : !!path?.startsWith(href));
  const groups = sections(role);
  const strip = useRef<HTMLDivElement>(null);
  // On phones, bring the current page's chip into view in the scrolling strip.
  useEffect(() => {
    const el = strip.current;
    const on = el?.querySelector<HTMLElement>('[aria-current="page"]');
    if (el && on && el.scrollWidth > el.clientWidth) el.scrollTo({ left: on.offsetLeft - el.clientWidth / 2 + on.offsetWidth / 2 });
  }, [path]);
  return (
    <nav aria-label="Admin">
      {/* Desktop: grouped list */}
      <div className="hidden space-y-6 px-3 lg:block">
        {groups.map((g) => (
          <div key={g.title}>
            <p className="px-3 pb-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-muted">{g.title}</p>
            <ul className="space-y-0.5">
              {g.links.map((l) => {
                const on = isOn(l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={on ? "page" : undefined}
                      className={`relative flex min-h-10 items-center rounded-[10px] px-3 text-[0.9375rem] transition-colors ${
                        on ? "bg-ivory/[0.07] font-medium text-ivory" : "text-sand hover:bg-ivory/[0.04] hover:text-ivory"
                      }`}
                    >
                      {on ? <span aria-hidden className="absolute inset-y-2 start-0 w-[3px] rounded-full bg-gold" /> : null}
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Phones and tablets: one scrolling strip */}
      <div ref={strip} className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-3 lg:hidden">
        {groups.flatMap((g) => g.links).map((l) => {
          const on = isOn(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={on ? "page" : undefined}
              className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-[0.875rem] transition-colors ${
                on ? "border-gold bg-gold font-medium text-ink" : "border-line text-sand hover:text-ivory"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
        <Link href="/admin/account" aria-current={isOn("/admin/account") ? "page" : undefined} className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-[0.875rem] ${isOn("/admin/account") ? "border-gold bg-gold font-medium text-ink" : "border-line text-sand"}`}>
          Account
        </Link>
        <form action={logoutAction} className="shrink-0">
          <button type="submit" className="whitespace-nowrap rounded-full border border-line px-3.5 py-2 text-[0.875rem] text-sand">
            Sign out
          </button>
        </form>
      </div>
    </nav>
  );
}
