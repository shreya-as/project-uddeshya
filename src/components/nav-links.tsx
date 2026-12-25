"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV } from "./nav";


export function NavLinks() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = NAV.map((item) => {
    const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setOpen(false)}
        aria-current={active ? "page" : undefined}
        className={`rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
          active ? "bg-teal text-white" : "text-ink hover:bg-sand"
        }`}
      >
        {item.label}
      </Link>
    );
  });

  return (
    <>
      <nav className="hidden gap-1 lg:flex">{links}</nav>
      <button
        type="button"
        className="rounded-md p-2 lg:hidden"
        aria-expanded={open}
        aria-label="Toggle menu"
        onClick={() => setOpen((o) => !o)}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
        </svg>
      </button>
      {open && (
        <nav className="absolute inset-x-0 top-full flex flex-col gap-1 border-b border-sand bg-cream p-4 shadow-lg lg:hidden">
          {links}
        </nav>
      )}
    </>
  );
}
