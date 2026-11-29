import { prisma } from "@/lib/prisma";
import { getSession, isSuperAdmin } from "@/lib/auth";
import { QuickCreateForm } from "@/components/QuickCreateForm";
import { DeleteButton } from "@/components/DeleteButton";

export default async function AdminSupportPage() {
  const session = await getSession();
  const canDelete = isSuperAdmin(session);
  let tickets: Array<{ id: string; subject: string; priority: string; status: string }> = [];
  try {
    tickets = await prisma.ticket.findMany({ orderBy: { createdAt: "desc" } });
  } catch {}

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Support Tickets</h1>
      <QuickCreateForm
        endpoint="/api/support"
        buttonLabel="Create Ticket"
        fields={[
          { name: "subject", placeholder: "Subject", required: true },
          { name: "message", placeholder: "Message" },
          { name: "priority", placeholder: "Priority (low/medium/high)" },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {tickets.length === 0 ? (
          <p className="text-sm text-slate-500">No support tickets yet.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="border-b text-slate-500">
              <tr>
                <th className="py-2">Subject</th>
                <th className="py-2">Priority</th>
                <th className="py-2">Status</th>
                {canDelete && <th className="py-2 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y">
              {tickets.map((t) => (
                <tr key={t.id}>
                  <td className="py-2 font-medium">{t.subject}</td>
                  <td className="py-2">{t.priority}</td>
                  <td className="py-2">{t.status}</td>
                  {canDelete && (
                    <td className="py-2 text-right">
                      <DeleteButton endpoint="/api/support" id={t.id} />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
