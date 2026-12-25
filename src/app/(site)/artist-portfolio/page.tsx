import type { Metadata } from "next";
import { PageHero, Picture } from "@/components/media";
import { getArtworks, getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Artist Portfolio" };

export default async function PortfolioPage() {
  const [s, artworks] = await Promise.all([getSettings(), getArtworks()]);

  return (
    <>
      <PageHero image={s.portfolioHero} title="Artist Portfolio" />
      <section className="mx-auto max-w-6xl px-6 py-20">
        {artworks.length === 0 ? (
          <p className="text-center text-lg text-ink/70">Our portfolio is being curated. Check back soon.</p>
        ) : (
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {artworks.map((a) => (
              <figure key={a.id} className="mb-6 break-inside-avoid overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-sand">
                <Picture src={a.image} alt={a.title} className="w-full" />
                <figcaption className="p-5">
                  <h2 className="font-display text-xl uppercase tracking-wide text-teal-dark">{a.title}</h2>
                  <p className="text-sm text-clay">{[a.artist, a.year].filter(Boolean).join(" · ")}</p>
                  {a.description && <p className="mt-2 text-ink/80">{a.description}</p>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
