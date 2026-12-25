import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { NAV } from "@/components/nav";
import { NavLinks } from "@/components/nav-links";
import { getSettings } from "@/lib/content";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const s = await getSettings();

  return (
    <>
      <div className="bg-teal-dark px-4 py-2 text-center text-xs text-white/90 sm:text-sm">
        Please reach out to us:{" "}
        <a href={`mailto:${s.email}`} className="font-semibold underline-offset-2 hover:underline">
          {s.email}
        </a>
        {s.instagram && (
          <>
            {" · "}
            <a href={s.instagram} target="_blank" rel="noreferrer" className="hover:underline">
              Follow us on Instagram
            </a>
          </>
        )}
      </div>

      <header className="sticky top-0 z-30 border-b border-sand bg-cream/95 backdrop-blur">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            {s.logo && <img src={s.logo} alt="" className="h-12 w-12 rounded-full object-cover" />}
            <span className="font-display text-lg uppercase leading-tight tracking-wide text-teal-dark sm:text-xl">
              {s.siteName}
            </span>
          </Link>
          <NavLinks />
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer id="contact" className="bg-teal-dark text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl uppercase tracking-wide">Get in touch</h2>
            <p className="mt-4 text-white/85">{s.contactCta}</p>
            <p className="mt-6">
              <a href={`mailto:${s.email}`} className="text-lg font-semibold text-sun hover:underline">
                {s.email}
              </a>
            </p>
            <div className="mt-6 flex gap-4 text-sm uppercase tracking-wider">
              {s.instagram && (
                <a href={s.instagram} target="_blank" rel="noreferrer" className="hover:text-sun">
                  Instagram
                </a>
              )}
              {s.facebook && (
                <a href={s.facebook} target="_blank" rel="noreferrer" className="hover:text-sun">
                  Facebook
                </a>
              )}
            </div>
          </div>
          <ContactForm />
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-white/70">
            <p>{s.tagline}</p>
            <nav className="flex flex-wrap gap-4">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
