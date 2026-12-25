"use server";

import { db, schema } from "@/db";

export type ContactState = { error?: string; ok?: boolean } | undefined;

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field.
  if (formData.get("company")) return { ok: true };

  const name = String(formData.get("name") ?? "").trim().slice(0, 200);
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);

  if (!name || !message) return { error: "Please fill in your name and message." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please enter a valid email." };

  await db.insert(schema.messages).values({ name, email, message });
  return { ok: true };
}
