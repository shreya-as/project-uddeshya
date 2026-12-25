import { Picture, SectionTitle, YouTube } from "@/components/media";
import { getEvents, getHighlights, getSettings } from "@/lib/content";

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export default async function HomePage() {
  const [s, highlights, events] = await Promise.all([getSettings(), getHighlights("home"), getEvents()]);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-teal-dark">
        {s.homeHero && (
          <img src={s.homeHero} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50" />
        )}
        <div className="mx-auto max-w-5xl px-6 py-28 text-center text-white sm:py-40">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-sun">Art &amp; Soul brings you</p>
          <h1 className="font-display text-5xl uppercase tracking-wide sm:text-7xl">{s.siteName}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90 sm:text-xl">{s.mission}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#about" className="rounded-full bg-sun px-8 py-3 font-semibold uppercase tracking-wider text-ink hover:bg-white">
              Learn more
            </a>
            <a href="#contact" className="rounded-full border border-white/60 px-8 py-3 font-semibold uppercase tracking-wider hover:bg-white/10">
              Contact us
            </a>
          </div>
        </div>
      </section>

      {/* Video */}
      {s.homeVideoUrl && (
        <section className="mx-auto max-w-4xl px-6 py-20">
          <SectionTitle eyebrow={s.homeVideoCaption}>{s.homeVideoTitle}</SectionTitle>
          <YouTube url={s.homeVideoUrl} title={s.homeVideoTitle} />
        </section>
      )}

      {/* About */}
      <section id="about" className="bg-sand">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <SectionTitle eyebrow="Who we are">About Project Uddeshya</SectionTitle>
          <p className="font-display text-2xl leading-snug text-teal sm:text-3xl">{s.mission}</p>
        </div>
      </section>

      {/* Achievements / Sponsorship / Grants */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {highlights.map((h) => (
            <article key={h.id} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-sand">
              <Picture src={h.image} alt={h.title} className="aspect-[4/3] w-full" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl uppercase tracking-wide text-teal-dark">{h.title}</h3>
                <p className="mt-3 flex-1 text-ink/80">{h.body}</p>
                {h.linkUrl && (
                  <a href={h.linkUrl} target="_blank" rel="noreferrer" className="mt-4 font-semibold text-clay hover:underline">
                    {h.linkLabel || "Learn more"} →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Events */}
      {events.length > 0 && (
        <section className="bg-white">
          <div className="mx-auto max-w-4xl px-6 py-20">
            <SectionTitle eyebrow="What we've been up to">Upcoming &amp; Past Events</SectionTitle>
            <ol className="relative border-l-2 border-sun/60 pl-8">
              {events.map((e) => (
                <li key={e.id} className="relative mb-10 last:mb-0">
                  <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-cream bg-clay" />
                  <time className="text-sm font-semibold uppercase tracking-wider text-clay">{formatDate(e.date)}</time>
                  <h3 className="mt-1 text-xl font-semibold text-teal-dark">{e.title}</h3>
                  {e.location && <p className="text-ink/70">{e.location}</p>}
                  {e.description && <p className="mt-2 text-ink/80">{e.description}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
    </>
  );
}
