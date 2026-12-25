"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/actions";

const input =
  "w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-sun focus:outline-none";

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, undefined);

  if (state?.ok) {
    return (
      <p className="rounded-lg bg-white/10 p-6 text-lg">
        Thank you! Your message has reached us — we&apos;ll get back to you soon.
      </p>
    );
  }

  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={input} aria-label="Your name" />
        <input name="email" type="email" required placeholder="Email" className={input} aria-label="Email" />
      </div>
      <textarea name="message" required rows={4} placeholder="How can we help?" className={input} aria-label="Message" />
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {state?.error && <p className="text-sun">{state.error}</p>}
      <button
        disabled={pending}
        className="justify-self-start rounded-full bg-sun px-8 py-3 font-semibold uppercase tracking-wider text-ink transition hover:bg-white disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
