import { prisma } from "@/lib/prisma";
import { getSession, isSuperAdmin } from "@/lib/auth";
import { QuickCreateForm } from "@/components/QuickCreateForm";
import { DeleteButton } from "@/components/DeleteButton";

export default async function AdminClientsPage() {
  const session = await getSession();
  const canDelete = isSuperAdmin(session);
  let clients: Array<{
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
    company: string | null;
    status: string;
  }> = [];

  try {
    clients = await prisma.client.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    // Database not connected yet
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Clients</h1>
      <QuickCreateForm
        endpoint="/api/clients"
        buttonLabel="Add Client"
        fields={[
          { name: "name", placeholder: "Client Name", required: true },
          { name: "company", placeholder: "Company" },
          { name: "email", placeholder: "Email", type: "email" },
          { name: "phone", placeholder: "Phone" },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {clients.length === 0 ? (
          <p className="text-sm text-slate-500">No clients yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b text-slate-500">
                <tr>
                  <th className="py-2">Name</th>
                  <th className="py-2">Company</th>
                  <th className="py-2">Email</th>
                  <th className="py-2">Phone</th>
                  <th className="py-2">Status</th>
                  {canDelete && <th className="py-2 text-right">Action</th>}
                </tr>
              </thead>
              <tbody className="divide-y">
                {clients.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2 font-medium">{c.name}</td>
                    <td className="py-2">{c.company ?? "-"}</td>
                    <td className="py-2">{c.email ?? "-"}</td>
                    <td className="py-2">{c.phone ?? "-"}</td>
                    <td className="py-2">{c.status}</td>
                    {canDelete && (
                      <td className="py-2 text-right">
                        <DeleteButton endpoint="/api/clients" id={c.id} />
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
