import type { Metadata } from "next";
import { PageHero, Paragraphs, Picture, YouTube } from "@/components/media";
import { getActivities, getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Activities" };

export default async function ActivitiesPage() {
  const [s, activities] = await Promise.all([getSettings(), getActivities()]);

  return (
    <>
      <PageHero image={s.activitiesHero} title="Activities" subtitle="Programmes and collaborations across Nepal and abroad." />
      <section className="mx-auto max-w-6xl space-y-20 px-6 py-20">
        {activities.map((a, i) => (
          <article key={a.id} className="grid items-center gap-10 md:grid-cols-2">
            <div className={i % 2 ? "md:order-2" : ""}>
              {a.videoUrl ? (
                <YouTube url={a.videoUrl} title={a.title} />
              ) : (
                <Picture src={a.image} alt={a.title} className="aspect-[4/3] w-full rounded-2xl shadow-md" />
              )}
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clay">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 font-display text-3xl uppercase tracking-wide text-teal-dark">{a.title}</h2>
              {a.description && <Paragraphs text={a.description} className="mt-4 text-lg text-ink/80" />}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
