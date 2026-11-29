import { prisma } from "@/lib/prisma";
import { ApiKeyManager } from "@/components/ApiKeyManager";

export default async function AdminSettingsPage() {
  let apiKeys: Array<{ id: string; name: string; key: string; active: boolean }> = [];
  try {
    apiKeys = await prisma.apiKey.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    // Database not connected yet
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
      <ApiKeyManager initialKeys={apiKeys} />
    </div>
  );
}
