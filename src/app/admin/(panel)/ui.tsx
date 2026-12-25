"use client";

import { useActionState, useState } from "react";
import type { Field } from "@/lib/resources";
import type { FormState } from "../actions";

const inputCls =
  "mt-1 w-full rounded-lg border border-ink/15 bg-white px-3 py-2 focus:border-teal focus:outline-none";

export function FieldInput({ field, value }: { field: Field; value: string | number | undefined }) {
  const v = value ?? "";
  const [preview, setPreview] = useState(String(v));

  return (
    <label className="block">
      <span className="text-sm font-semibold">
        {field.label}
        {field.required && <span className="text-clay"> *</span>}
      </span>
      {field.type === "textarea" ? (
        <textarea name={field.name} defaultValue={v} rows={5} required={field.required} className={inputCls} />
      ) : field.type === "select" ? (
        <select name={field.name} defaultValue={String(v)} className={inputCls}>
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : field.type === "image" ? (
        <div className="mt-1 flex gap-4">
          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-sand">
            {preview && <img src={preview} alt="" className="h-full w-full object-cover" />}
          </div>
          <div className="flex-1 space-y-2">
            <input
              type="file"
              name={`${field.name}__file`}
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) setPreview(URL.createObjectURL(f));
              }}
              className="block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-teal file:px-3 file:py-1.5 file:text-white"
            />
            <input
              name={field.name}
              defaultValue={v}
              placeholder="…or paste an image URL / path"
              onChange={(e) => setPreview(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>
      ) : (
        <input
          name={field.name}
          type={field.type === "number" ? "number" : field.type === "date" ? "date" : field.type === "url" ? "url" : "text"}
          defaultValue={v}
          required={field.required}
          className={inputCls}
        />
      )}
      {field.help && <span className="mt-1 block text-xs text-ink/60">{field.help}</span>}
    </label>
  );
}

export function EntityForm({
  fields,
  values,
  action,
  submitLabel = "Save",
}: {
  fields: Field[];
  values: Record<string, string | number>;
  action: (prev: FormState, fd: FormData) => Promise<FormState>;
  submitLabel?: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  return (
    <form action={formAction} className="space-y-5">
      {fields.map((f) => (
        <FieldInput key={f.name} field={f} value={values[f.name]} />
      ))}
      {state?.error && <p className="rounded-md bg-clay/10 px-3 py-2 text-clay">{state.error}</p>}
      {state?.ok && <p className="rounded-md bg-teal/10 px-3 py-2 text-teal">{state.ok}</p>}
      <button
        disabled={pending}
        className="rounded-lg bg-teal px-6 py-2.5 font-semibold text-white hover:bg-teal-dark disabled:opacity-60"
      >
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}

/** Form with a confirm() prompt before submitting (used for deletes). */
export function ConfirmForm({
  action,
  message,
  children,
  className,
}: {
  action: () => Promise<void>;
  message: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
    >
      <button className={className}>{children}</button>
    </form>
  );
}
