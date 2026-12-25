import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { resources } from "@/lib/resources";
import { deleteItem, saveItem } from "../../../actions";
import { ConfirmForm, EntityForm } from "../../ui";

export default async function EditItem({ params }: PageProps<"/admin/[resource]/[id]">) {
  await requireAdmin();
  const { resource: key, id: rawId } = await params;
  const resource = resources[key];
  const id = Number(rawId);
  if (!resource || !Number.isInteger(id)) notFound();

  const table = resource.table as typeof schema.teamMembers;
  const [row] = await db.select().from(table).where(eq(table.id, id));
  if (!row) notFound();

  return (
    <div className="max-w-3xl">
      <Link href={`/admin/${key}`} className="text-sm text-teal hover:underline">
        ← {resource.label}
      </Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-3xl uppercase tracking-wide text-teal-dark">Edit {resource.singular.toLowerCase()}</h1>
        <ConfirmForm
          action={deleteItem.bind(null, key, id)}
          message={`Delete this ${resource.singular.toLowerCase()}? This cannot be undone.`}
          className="rounded-lg px-4 py-2 text-sm font-semibold text-clay ring-1 ring-clay/40 hover:bg-clay/10"
        >
          Delete
        </ConfirmForm>
      </div>
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <EntityForm
          fields={resource.fields}
          values={row as unknown as Record<string, string | number>}
          action={saveItem.bind(null, key, id)}
        />
      </div>
    </div>
  );
}
