import { prisma } from "@/lib/prisma";
import { QuickCreateForm } from "@/components/QuickCreateForm";

export default async function AdminProposalsPage() {
  let proposals: Array<{ id: string; title: string; amount: number; status: string }> = [];
  try {
    proposals = await prisma.proposal.findMany({ orderBy: { createdAt: "desc" } });
  } catch {}

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Proposals</h1>
      <QuickCreateForm
        endpoint="/api/proposals"
        buttonLabel="Add Proposal"
        fields={[
          { name: "title", placeholder: "Proposal Title", required: true },
          { name: "amount", placeholder: "Amount", type: "number" },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {proposals.length === 0 ? (
          <p className="text-sm text-slate-500">No proposals yet.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="border-b text-slate-500">
              <tr>
                <th className="py-2">Title</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {proposals.map((p) => (
                <tr key={p.id}>
                  <td className="py-2 font-medium">{p.title}</td>
                  <td className="py-2">{p.amount.toFixed(2)}</td>
                  <td className="py-2">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
