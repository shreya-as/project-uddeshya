import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { settingGroups } from "@/lib/resources";
import { saveSettings } from "../../actions";
import { EntityForm } from "../ui";

export default async function SettingsPage() {
  await requireAdmin();
  const rows = await db.select().from(schema.settings);
  const values = Object.fromEntries(rows.map((r) => [r.key, r.value]));

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-3xl uppercase tracking-wide text-teal-dark">Site content</h1>
      <p className="mt-2 text-ink/70">Text, links and banner images used across the public site.</p>
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        {/* One form for all groups so a single Save persists everything. */}
        <EntityForm
          fields={settingGroups.flatMap((g) => g.fields)}
          values={values}
          action={saveSettings}
          submitLabel="Save all"
        />
      </div>
    </div>
  );
}
