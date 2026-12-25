import "server-only";
import { asc, desc, eq } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db, schema } from "@/db";

/**
 * Public-site reads. Cached indefinitely and tagged "content";
 * every admin mutation calls updateTag("content") so edits show up immediately.
 */
export const CONTENT_TAG = "content";

export type Settings = Record<string, string>;

export async function getSettings(): Promise<Settings> {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_TAG);
  const rows = await db.select().from(schema.settings);
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export async function getTeam() {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_TAG);
  return db.select().from(schema.teamMembers).orderBy(asc(schema.teamMembers.sortOrder));
}

export async function getActivities() {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_TAG);
  return db.select().from(schema.activities).orderBy(asc(schema.activities.sortOrder));
}

export async function getEvents() {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_TAG);
  return db.select().from(schema.events).orderBy(desc(schema.events.date));
}

export async function getHighlights(section: "home" | "focus") {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_TAG);
  return db
    .select()
    .from(schema.highlights)
    .where(eq(schema.highlights.section, section))
    .orderBy(asc(schema.highlights.sortOrder));
}

export async function getArtworks() {
  "use cache";
  cacheLife("max");
  cacheTag(CONTENT_TAG);
  return db.select().from(schema.artworks).orderBy(asc(schema.artworks.sortOrder));
}
