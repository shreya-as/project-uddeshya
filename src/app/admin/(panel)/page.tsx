import Link from "next/link";
import { count, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { resources } from "@/lib/resources";

export default async function Dashboard() {
  await requireAdmin();

  const counts = await Promise.all(
    Object.values(resources).map(async (r) => {
      const [row] = await db.select({ n: count() }).from(r.table);
      return { ...r, n: row.n };
    }),
  );
  const [unread] = await db
    .select({ n: count() })
    .from(schema.messages)
    .where(eq(schema.messages.read, false));

  return (
    <div>
      <h1 className="font-display text-3xl uppercase tracking-wide text-teal-dark">Dashboard</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Card href="/admin/messages" label="Unread messages" n={unread.n} accent />
        <Card href="/admin/settings" label="Site content & banners" />
        {counts.map((r) => (
          <Card key={r.key} href={`/admin/${r.key}`} label={r.label} n={r.n} />
        ))}
      </div>
    </div>
  );
}

function Card({ href, label, n, accent }: { href: string; label: string; n?: number; accent?: boolean }) {
  return (
    <Link
      href={href}
      className={`rounded-xl p-6 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-md ${
        accent && n ? "bg-clay text-white" : "bg-white"
      }`}
    >
      {n !== undefined && <p className="font-display text-4xl">{n}</p>}
      <p className={n !== undefined ? "mt-1 text-sm uppercase tracking-wider opacity-80" : "font-semibold"}>{label}</p>
    </Link>
  );
}
