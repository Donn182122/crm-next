"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DeleteButton } from "@/components/DeleteButton";

interface ApiKeyItem {
  id: string;
  name: string;
  key: string;
  active: boolean;
}

export function ApiKeyManager({
  initialKeys,
  canDelete = false,
}: {
  initialKeys: ApiKeyItem[];
  canDelete?: boolean;
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/keys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name || "Website Integration" }),
    });
    setLoading(false);
    if (res.ok) {
      setName("");
      router.refresh();
    }
  }

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Website API Keys</h2>
        <p className="text-sm text-slate-500">
          Generate an API key to send inquiries to <code>POST /api/leads</code> using the{" "}
          <code>X-API-KEY</code> header.
        </p>
      </div>

      <form onSubmit={handleCreate} className="flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Website name (e.g. phcoderz.com)"
          className="flex-1 rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate API Key"}
        </button>
      </form>

      {initialKeys.length > 0 && (
        <div className="divide-y border rounded-lg">
          {initialKeys.map((item) => (
            <div key={item.id} className="p-3 flex items-center justify-between gap-4 text-sm">
              <div>
                <div className="font-medium">{item.name}</div>
                <code className="text-xs text-slate-600">{item.key}</code>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(item.key)}
                  className="rounded border px-2.5 py-1 text-xs hover:bg-slate-50"
                >
                  Copy
                </button>
                {canDelete && <DeleteButton endpoint="/api/keys" id={item.id} />}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
