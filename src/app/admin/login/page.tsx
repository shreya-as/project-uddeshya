"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, undefined);

  return (
    <main className="flex flex-1 items-center justify-center bg-sand px-4">
      <form action={action} className="w-full max-w-sm space-y-5 rounded-2xl bg-white p-8 shadow-lg">
        <div className="text-center">
          <img src="/images/logo.png" alt="" className="mx-auto h-16 w-16 rounded-full" />
          <h1 className="mt-3 font-display text-2xl uppercase tracking-wide text-teal-dark">Admin login</h1>
        </div>
        <label className="block">
          <span className="text-sm font-semibold">Password</span>
          <input
            name="password"
            type="password"
            required
            autoFocus
            className="mt-1 w-full rounded-lg border border-sand px-3 py-2 focus:border-teal focus:outline-none"
          />
        </label>
        {state?.error && <p className="text-sm text-clay">{state.error}</p>}
        <button
          disabled={pending}
          className="w-full rounded-lg bg-teal py-2.5 font-semibold text-white hover:bg-teal-dark disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}
