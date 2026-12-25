"use server";

import { eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { db, schema } from "@/db";
import { checkPassword, createSession, destroySession, requireAdmin } from "@/lib/auth";
import { CONTENT_TAG } from "@/lib/content";
import { resources, settingGroups, type Field } from "@/lib/resources";
import { saveUpload } from "@/lib/uploads";

export type FormState = { error?: string; ok?: string } | undefined;

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) return { error: "Wrong password." };
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/** Reads one field from a form, handling image uploads (file input wins over URL input). */
async function readField(field: Field, formData: FormData): Promise<string | number> {
  if (field.type === "image") {
    const file = formData.get(`${field.name}__file`);
    if (file instanceof File && file.size > 0) return saveUpload(file);
  }
  const raw = String(formData.get(field.name) ?? "").trim();
  if (field.type === "number") return Number(raw) || 0;
  return raw;
}

async function readFields(fields: Field[], formData: FormData) {
  const values: Record<string, string | number> = {};
  for (const field of fields) {
    const v = await readField(field, formData);
    if (field.required && v === "") throw new Error(`${field.label} is required.`);
    values[field.name] = v;
  }
  return values;
}

export async function saveItem(
  resourceKey: string,
  id: number | null,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const resource = resources[resourceKey];
  if (!resource) return { error: "Unknown resource." };

  try {
    const values = await readFields(resource.fields, formData);
    // Tables share an integer `id` column; the union type is too wide for Drizzle to infer.
    const table = resource.table as typeof schema.teamMembers;
    if (id) {
      await db.update(table).set(values).where(eq(table.id, id));
    } else {
      await db.insert(table).values(values as typeof table.$inferInsert);
    }
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Save failed." };
  }
  updateTag(CONTENT_TAG);
  redirect(`/admin/${resourceKey}`);
}

export async function deleteItem(resourceKey: string, id: number) {
  await requireAdmin();
  const resource = resources[resourceKey];
  if (!resource) return;
  const table = resource.table as typeof schema.teamMembers;
  await db.delete(table).where(eq(table.id, id));
  updateTag(CONTENT_TAG);
  redirect(`/admin/${resourceKey}`);
}

export async function saveSettings(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  try {
    const values = await readFields(
      settingGroups.flatMap((g) => g.fields),
      formData,
    );
    for (const [key, value] of Object.entries(values)) {
      await db
        .insert(schema.settings)
        .values({ key, value: String(value) })
        .onConflictDoUpdate({ target: schema.settings.key, set: { value: String(value) } });
    }
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Save failed." };
  }
  updateTag(CONTENT_TAG);
  return { ok: "Settings saved." };
}

export async function setMessageRead(id: number, read: boolean) {
  await requireAdmin();
  await db.update(schema.messages).set({ read }).where(eq(schema.messages.id, id));
  redirect("/admin/messages");
}

export async function deleteMessage(id: number) {
  await requireAdmin();
  await db.delete(schema.messages).where(eq(schema.messages.id, id));
  redirect("/admin/messages");
}
