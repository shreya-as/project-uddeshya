import Link from "next/link";
import { notFound } from "next/navigation";
import { asc, desc } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { resources } from "@/lib/resources";

export default async function ResourceList({ params }: PageProps<"/admin/[resource]">) {
  await requireAdmin();
  const { resource: key } = await params;
  const resource = resources[key];
  if (!resource) notFound();

  const table = resource.table as typeof schema.teamMembers;
  const rows = (await db
    .select()
    .from(table)
    .orderBy(
      resource.orderBy === "date" ? desc(schema.events.date) : asc(table.sortOrder),
    )) as Record<string, string | number>[];

  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl uppercase tracking-wide text-teal-dark">{resource.label}</h1>
        <Link href={`/admin/${key}/new`} className="rounded-lg bg-teal px-4 py-2 font-semibold text-white hover:bg-teal-dark">
          + New {resource.singular.toLowerCase()}
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-sand text-xs uppercase tracking-wider text-ink/60">
            <tr>
              {resource.listColumns.map((c) => (
                <th key={c} className="px-4 py-3">
                  {resource.fields.find((f) => f.name === c)?.label ?? c}
                </th>
              ))}
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-sand/60 last:border-0 hover:bg-cream">
                {resource.listColumns.map((c) => (
                  <td key={c} className="px-4 py-3">
                    {String(row[c] ?? "")}
                  </td>
                ))}
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/${key}/${row.id}`} className="font-semibold text-teal hover:underline">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={resource.listColumns.length + 1} className="px-4 py-8 text-center text-ink/60">
                  Nothing here yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
