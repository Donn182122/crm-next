"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Field {
  name: string;
  placeholder: string;
  type?: string;
  required?: boolean;
}

export function QuickCreateForm({
  endpoint,
  buttonLabel,
  fields,
}: {
  endpoint: string;
  buttonLabel: string;
  fields: Field[];
}) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    setLoading(false);
    if (res.ok) {
      setValues({});
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border bg-white p-4 shadow-sm flex flex-wrap gap-2">
      {fields.map((f) => (
        <input
          key={f.name}
          type={f.type ?? "text"}
          required={f.required}
          placeholder={f.placeholder}
          value={values[f.name] ?? ""}
          onChange={(e) => setValues((prev) => ({ ...prev, [f.name]: e.target.value }))}
          className="flex-1 min-w-[160px] rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400"
        />
      ))}
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
      >
        {loading ? "Saving..." : buttonLabel}
      </button>
    </form>
  );
}
