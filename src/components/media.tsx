/** Image that falls back to a soft painted placeholder when no src is set. */
export function Picture({
  src,
  alt,
  className = "",
}: {
  src?: string;
  alt: string;
  className?: string;
}) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex items-center justify-center bg-gradient-to-br from-sun/60 via-clay/40 to-teal/50 ${className}`}
    >
      <span className="font-display text-4xl text-white/80 uppercase tracking-widest">
        {initials(alt)}
      </span>
    </div>
  );
}

function initials(text: string) {
  return text
    .replace(/^(Mr|Ms|Mrs|Dr)\.?\s+/i, "")
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

export function youtubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m?.[1];
}

export function YouTube({ url, title }: { url: string; title: string }) {
  const id = youtubeId(url);
  if (!id) return null;
  return (
    <div className="aspect-video w-full overflow-hidden rounded-2xl bg-ink shadow-lg">
      <iframe
        className="h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

export function PageHero({
  image,
  title,
  subtitle,
}: {
  image?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-teal-dark">
      {image ? (
        <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
      ) : (
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-teal-dark via-teal to-clay/70" />
      )}
      <div className="mx-auto max-w-5xl px-6 py-24 text-center text-white sm:py-32">
        <h1 className="font-display text-4xl uppercase tracking-wide sm:text-6xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-5 max-w-3xl text-lg text-white/90 sm:text-xl">{subtitle}</p>}
      </div>
    </section>
  );
}

export function SectionTitle({ children, eyebrow }: { children: React.ReactNode; eyebrow?: string }) {
  return (
    <div className="mb-10 text-center">
      {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-clay">{eyebrow}</p>}
      <h2 className="font-display text-3xl uppercase tracking-wide text-teal-dark sm:text-4xl">{children}</h2>
    </div>
  );
}

export function Paragraphs({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`prose-p ${className}`}>
      {text
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map((p, i) => (
          <p key={i}>{p}</p>
        ))}
    </div>
  );
}
