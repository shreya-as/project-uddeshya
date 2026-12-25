import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { resources } from "@/lib/resources";
import { saveItem } from "../../../actions";
import { EntityForm } from "../../ui";

export default async function NewItem({ params }: PageProps<"/admin/[resource]/new">) {
  await requireAdmin();
  const { resource: key } = await params;
  const resource = resources[key];
  if (!resource) notFound();

  return (
    <div className="max-w-3xl">
      <Link href={`/admin/${key}`} className="text-sm text-teal hover:underline">
        ← {resource.label}
      </Link>
      <h1 className="mt-2 font-display text-3xl uppercase tracking-wide text-teal-dark">New {resource.singular.toLowerCase()}</h1>
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <EntityForm fields={resource.fields} values={{}} action={saveItem.bind(null, key, null)} submitLabel="Create" />
      </div>
    </div>
  );
}
