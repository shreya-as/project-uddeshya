import type { Metadata } from "next";
import { PageHero, Paragraphs, Picture, SectionTitle } from "@/components/media";
import { getHighlights, getSettings, getTeam } from "@/lib/content";

export const metadata: Metadata = { title: "Team Members" };

export default async function TeamPage() {
  const [s, team, focus] = await Promise.all([getSettings(), getTeam(), getHighlights("focus")]);

  return (
    <>
      <PageHero image={s.teamHero} title="Our Team Members" subtitle="Artists, educators, health workers and counsellors working together." />

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <article key={m.id} className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-sand">
              <Picture src={m.photo} alt={m.name} className="mx-auto h-32 w-32 rounded-full" />
              <h2 className="mt-5 font-display text-xl uppercase tracking-wide text-teal-dark">{m.name}</h2>
              <p className="mt-1 text-clay">{m.role}</p>
              {m.bio && <p className="mt-3 text-sm text-ink/75">{m.bio}</p>}
            </article>
          ))}
        </div>
      </section>

      {focus.length > 0 && (
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <SectionTitle eyebrow="Where we work">Mental Health, Everywhere</SectionTitle>
            <div className="grid gap-8 md:grid-cols-2">
              {focus.map((f) => (
                <article key={f.id} className="overflow-hidden rounded-2xl bg-cream ring-1 ring-sand">
                  <Picture src={f.image} alt={f.title} className="aspect-video w-full" />
                  <div className="p-6">
                    <h3 className="font-display text-2xl uppercase tracking-wide text-teal-dark">{f.title}</h3>
                    {f.body && <Paragraphs text={f.body} className="mt-3 text-ink/80" />}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
