import type { Metadata } from "next";
import { PageHero, Paragraphs, Picture } from "@/components/media";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Art & Soul" };

export default async function ArtSoulPage() {
  const s = await getSettings();

  return (
    <>
      <PageHero image={s.artSoulHero} title="Art & Soul" subtitle={s.artSoulHeading} />

      <section className="bg-sand">
        <p className="mx-auto max-w-4xl px-6 py-16 text-center font-display text-2xl leading-snug text-teal sm:text-3xl">
          {s.artSoulIntro}
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[2fr_3fr]">
        <div className="space-y-6">
          <Picture src={s.artSoulImage} alt="Art & Soul scholarship recipients" className="aspect-[4/5] w-full rounded-2xl shadow-md" />
          {s.artSoulQuote && (
            <blockquote className="border-l-4 border-sun pl-5 font-display text-xl italic text-teal-dark">
              {s.artSoulQuote}
            </blockquote>
          )}
        </div>
        <div>
          <h2 className="font-display text-3xl uppercase tracking-wide text-teal-dark sm:text-4xl">
            {s.artSoulProgramTitle}
          </h2>
          <Paragraphs text={s.artSoulBody ?? ""} className="mt-6 text-lg leading-relaxed text-ink/85" />
          {s.facebook && (
            <a
              href={s.facebook}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block rounded-full bg-teal px-8 py-3 font-semibold uppercase tracking-wider text-white hover:bg-teal-dark"
            >
              Follow Art &amp; Soul on Facebook
            </a>
          )}
        </div>
      </section>
    </>
  );
}
