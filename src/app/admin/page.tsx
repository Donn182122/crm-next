import { prisma } from "@/lib/prisma";
import { ApiKeyManager } from "@/components/ApiKeyManager";

export default async function AdminDashboardPage() {
  let leads: Array<{
    id: string;
    companyName: string | null;
    firstName: string | null;
    lastName: string | null;
    email: string | null;
    phone: string | null;
    source: string;
    status: string;
  }> = [];
  let apiKeys: Array<{ id: string; name: string; key: string; active: boolean }> = [];

  try {
    [leads, apiKeys] = await Promise.all([
      prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
      prisma.apiKey.findMany({ orderBy: { createdAt: "desc" } }),
    ]);
  } catch {
    // PostgreSQL not connected yet
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Total Leads</div>
          <div className="text-2xl font-bold mt-1">{leads.length}</div>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Active API Keys</div>
          <div className="text-2xl font-bold mt-1">
            {apiKeys.filter((k) => k.active).length}
          </div>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Lead Capture Endpoint</div>
          <code className="text-xs bg-slate-100 px-2 py-1 rounded mt-2 block">
            POST /api/leads
          </code>
        </div>
      </div>

      <ApiKeyManager initialKeys={apiKeys} />

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Recent Website Inquiries</h2>
        {leads.length === 0 ? (
          <p className="text-sm text-slate-500">No leads yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b text-slate-500">
                <tr>
                  <th className="py-2">Name / Company</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Phone</th>
                  <th className="py-2">Source</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {leads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="py-2 font-medium">
                      {lead.companyName || `${lead.firstName ?? ""} ${lead.lastName ?? ""}`.trim()}
                    </td>
                    <td className="py-2">{lead.email ?? "-"}</td>
                    <td className="py-2">{lead.phone ?? "-"}</td>
                    <td className="py-2">{lead.source}</td>
                    <td className="py-2">
                      <span className="px-2 py-0.5 rounded-full text-xs bg-blue-50 text-blue-700">
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
