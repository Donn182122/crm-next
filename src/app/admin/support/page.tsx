import { prisma } from "@/lib/prisma";
import { QuickCreateForm } from "@/components/QuickCreateForm";

export default async function AdminSupportPage() {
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
              </tr>
            </thead>
            <tbody className="divide-y">
              {tickets.map((t) => (
                <tr key={t.id}>
                  <td className="py-2 font-medium">{t.subject}</td>
                  <td className="py-2">{t.priority}</td>
                  <td className="py-2">{t.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
