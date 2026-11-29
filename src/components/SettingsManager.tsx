"use client";

import { useState } from "react";

export function SettingsManager({ initial }: { initial: Record<string, string> }) {
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    const res = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    setSaving(false);
    if (res.ok) setSaved(true);
  }

  const field = (key: string, label: string, placeholder = "", type = "text") => (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1">{label}</label>
      <input
        type={type}
        value={values[key] ?? ""}
        onChange={(e) => setValues((p) => ({ ...p, [key]: e.target.value }))}
        placeholder={placeholder}
        className="w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400"
      />
    </div>
  );

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold">Company Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {field("company.name", "Company Name", "PHCoderz")}
          {field("company.email", "Company Email", "info@phcoderz.com", "email")}
          {field("company.phone", "Phone", "+63 917 000 0000")}
          {field("company.currency", "Currency", "PHP")}
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold">Email (SMTP) & Tax</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {field("smtp.host", "SMTP Host", "smtp.hostinger.com")}
          {field("smtp.port", "SMTP Port", "465")}
          {field("smtp.user", "SMTP Username", "noreply@phcoderz.com")}
          {field("tax.rate", "Default Tax Rate (%)", "12")}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Settings"}
        </button>
        {saved && <span className="text-sm text-emerald-600 font-medium">Settings saved!</span>}
      </div>
    </form>
  );
}
