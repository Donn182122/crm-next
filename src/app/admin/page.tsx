import Link from "next/link";
import { prisma } from "@/lib/prisma";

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

  let clientCount = 0;
  let projectCount = 0;
  let invoiceCount = 0;

  try {
    [leads, clientCount, projectCount, invoiceCount] = await Promise.all([
      prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
      prisma.client.count(),
      prisma.project.count({ where: { status: "in_progress" } }),
      prisma.invoice.count({ where: { status: "unpaid" } }),
    ]);
  } catch {
    // Database not connected yet
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <Link
          href="/admin/settings"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Website API Settings
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Total Leads</div>
          <div className="text-2xl font-bold mt-1">{leads.length}</div>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Clients</div>
          <div className="text-2xl font-bold mt-1">{clientCount}</div>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Active Projects</div>
          <div className="text-2xl font-bold mt-1">{projectCount}</div>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Pending Invoices</div>
          <div className="text-2xl font-bold mt-1">{invoiceCount}</div>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Website Inquiries</h2>
          <Link href="/admin/leads" className="text-sm text-blue-600 hover:underline">
            View all
          </Link>
        </div>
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
