import { prisma } from "@/lib/prisma";
import { ApiKeyManager } from "@/components/ApiKeyManager";
import { SettingsManager } from "@/components/SettingsManager";

export default async function AdminSettingsPage() {
  let apiKeys: Array<{ id: string; name: string; key: string; active: boolean }> = [];
  let settingsMap: Record<string, string> = {};

  try {
    const [keys, rows] = await Promise.all([
      prisma.apiKey.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.setting.findMany(),
    ]);
    apiKeys = keys;
    settingsMap = Object.fromEntries(rows.map((r: { key: string; value: string }) => [r.key, r.value]));
  } catch {
    // Database not connected yet
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
      <SettingsManager initial={settingsMap} />
      <ApiKeyManager initialKeys={apiKeys} />
    </div>
  );
}
