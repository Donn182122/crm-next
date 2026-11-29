import { prisma } from "@/lib/prisma";
import { getSession, isSuperAdmin } from "@/lib/auth";
import { QuickCreateForm } from "@/components/QuickCreateForm";
import { DeleteButton } from "@/components/DeleteButton";

export default async function AdminEstimatesPage() {
  const session = await getSession();
  const canDelete = isSuperAdmin(session);
  let estimates: Array<{ id: string; number: string; title: string; amount: number; status: string }> = [];
  try {
    estimates = await prisma.estimate.findMany({ orderBy: { createdAt: "desc" } });
  } catch {}

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Estimates</h1>
      <QuickCreateForm
        endpoint="/api/estimates"
        buttonLabel="Add Estimate"
        fields={[
          { name: "number", placeholder: "Estimate # (e.g. EST-001)", required: true },
          { name: "title", placeholder: "Title", required: true },
          { name: "amount", placeholder: "Amount", type: "number" },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {estimates.length === 0 ? (
          <p className="text-sm text-slate-500">No estimates yet.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="border-b text-slate-500">
              <tr>
                <th className="py-2">Estimate #</th>
                <th className="py-2">Title</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Status</th>
                {canDelete && <th className="py-2 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y">
              {estimates.map((e) => (
                <tr key={e.id}>
                  <td className="py-2 font-medium">{e.number}</td>
                  <td className="py-2">{e.title}</td>
                  <td className="py-2">{e.amount.toFixed(2)}</td>
                  <td className="py-2">{e.status}</td>
                  {canDelete && (
                    <td className="py-2 text-right">
                      <DeleteButton endpoint="/api/estimates" id={e.id} />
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
