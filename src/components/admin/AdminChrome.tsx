import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getCurrentAdmin } from "@/lib/auth";
import { hasDatabase } from "@/lib/db";
import { logoutAction } from "@/app/admin/actions";
import { AdminNav } from "./AdminNav";

/** Sidebar shell for signed-in admins; the login page renders without it. */
export async function AdminChrome({ children }: { children: ReactNode }) {
  if (!hasDatabase) {
    return (
      <main className="mx-auto grid min-h-dvh max-w-xl place-items-center p-8 text-center">
        <div>
          <h1 className="font-display text-3xl uppercase">Database not connected</h1>
          <p className="mt-4 text-sand">
            The public site is running from the built-in menu data. To edit content, connect a Postgres database (Neon in the Vercel dashboard) and redeploy. See README, &ldquo;Deploy on Vercel&rdquo;.
          </p>
        </div>
      </main>
    );
  }
  const admin = await getCurrentAdmin();
  if (!admin) return <main className="min-h-dvh">{children}</main>;
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="border-b border-line bg-ink-2 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:border-b-0 lg:border-e">
        <div className="flex items-center justify-between gap-3 px-4 py-4 lg:px-6 lg:pb-7 lg:pt-6">
          <Link href="/admin" className="flex items-center gap-3">
            <Image src="/brand/logo-mark.png" alt="" width={32} height={40} className="h-9 w-auto" />
            <span className="leading-tight">
              <span className="font-display block text-[0.9375rem] uppercase tracking-wider text-ivory">Bell Pepper</span>
              <span className="block text-[0.75rem] uppercase tracking-[0.14em] text-muted">Admin</span>
            </span>
          </Link>
          <a href="/en" target="_blank" rel="noopener" className="rounded-full border border-line px-3.5 py-2 text-[0.8125rem] text-sand hover:text-ivory lg:hidden">
            View website ↗
          </a>
        </div>
        <div className="lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
          <AdminNav role={admin.role} />
        </div>
        <div className="hidden border-t border-line p-4 lg:block">
          <a href="/en" target="_blank" rel="noopener" className="btn btn-line action !min-h-10 w-full !text-[0.875rem]">
            View website ↗
          </a>
          <div className="mt-4 flex items-center gap-3">
            <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold font-medium text-ink">
              {admin.name.trim().charAt(0).toUpperCase() || "A"}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[0.9375rem] text-ivory">{admin.name}</p>
              <p className="truncate text-[0.8125rem] text-muted">{admin.email}</p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <Link href="/admin/account" className="flex-1 rounded-[10px] border border-line px-3 py-2 text-center text-[0.8125rem] text-sand hover:text-ivory">
              Account
            </Link>
            <form action={logoutAction} className="flex-1">
              <button type="submit" className="w-full rounded-[10px] border border-line px-3 py-2 text-[0.8125rem] text-sand hover:text-ivory">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <main className="min-w-0 px-4 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-[1200px]">{children}</div>
      </main>
    </div>
  );
}
