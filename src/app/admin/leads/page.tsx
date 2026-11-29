import { prisma } from "@/lib/prisma";
import { getSession, isSuperAdmin } from "@/lib/auth";
import { DeleteButton } from "@/components/DeleteButton";

export default async function AdminLeadsPage() {
  const session = await getSession();
  const canDelete = isSuperAdmin(session);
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

  try {
    leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    // Database not connected yet
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Leads</h1>
      <div className="rounded-xl border bg-white p-6 shadow-sm">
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
                  {canDelete && <th className="py-2 text-right">Action</th>}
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
                    <td className="py-2">{lead.status}</td>
                    {canDelete && (
                      <td className="py-2 text-right">
                        <DeleteButton endpoint="/api/leads" id={lead.id} />
                      </td>
                    )}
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
