import { desc } from "drizzle-orm";
import { db, schema } from "@/db";
import { requireAdmin } from "@/lib/auth";
import { deleteMessage, setMessageRead } from "../../actions";
import { ConfirmForm } from "../ui";

export default async function MessagesPage() {
  await requireAdmin();
  const messages = await db.select().from(schema.messages).orderBy(desc(schema.messages.createdAt));

  return (
    <div className="max-w-4xl">
      <h1 className="font-display text-3xl uppercase tracking-wide text-teal-dark">Messages</h1>
      <p className="mt-2 text-ink/70">Submissions from the contact form.</p>
      {messages.length === 0 && <p className="mt-8 text-ink/60">No messages yet.</p>}
      <ul className="mt-8 space-y-4">
        {messages.map((m) => (
          <li key={m.id} className={`rounded-xl bg-white p-5 shadow-sm ${m.read ? "opacity-70" : "ring-2 ring-clay/40"}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold">
                {m.name}{" "}
                <a href={`mailto:${m.email}`} className="font-normal text-teal hover:underline">
                  &lt;{m.email}&gt;
                </a>
              </p>
              <time className="text-xs text-ink/60">{m.createdAt} UTC</time>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-ink/85">{m.message}</p>
            <div className="mt-4 flex gap-3 text-sm">
              <form action={setMessageRead.bind(null, m.id, !m.read)}>
                <button className="rounded-md bg-sand px-3 py-1 hover:bg-sand/70">
                  Mark {m.read ? "unread" : "read"}
                </button>
              </form>
              <ConfirmForm
                action={deleteMessage.bind(null, m.id)}
                message="Delete this message?"
                className="rounded-md px-3 py-1 text-clay hover:bg-clay/10"
              >
                Delete
              </ConfirmForm>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
