import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { resources } from "@/lib/resources";
import { logout } from "../actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

// Admin is always per-request (session + live DB); skip instant-navigation validation.
export const instant = false;

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/settings", label: "Site content" },
  ...Object.values(resources).map((r) => ({ href: `/admin/${r.key}`, label: r.label })),
  { href: "/admin/messages", label: "Messages" },
];

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex flex-1 flex-col bg-sand/40 md:flex-row">
      <aside className="border-b border-sand bg-teal-dark text-white md:w-60 md:shrink-0 md:border-b-0">
        <div className="flex items-center justify-between p-5 md:block">
          <Link href="/admin" className="font-display text-xl uppercase tracking-wide">
            Uddeshya Admin
          </Link>
          <Link href="/" target="_blank" className="text-xs text-white/70 hover:text-white md:mt-1 md:block">
            View site ↗
          </Link>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:pb-0">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap rounded-md px-3 py-2 text-sm hover:bg-white/10">
              {l.label}
            </Link>
          ))}
          <form action={logout} className="md:mt-6">
            <button className="w-full whitespace-nowrap rounded-md px-3 py-2 text-left text-sm text-sun hover:bg-white/10">
              Log out
            </button>
          </form>
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-10">
        <Suspense fallback={<p className="text-ink/60">Loading…</p>}>{children}</Suspense>
      </main>
    </div>
  );
}
