import { prisma } from "@/lib/prisma";
import { getSession, isSuperAdmin } from "@/lib/auth";
import { QuickCreateForm } from "@/components/QuickCreateForm";
import { DeleteButton } from "@/components/DeleteButton";

export default async function AdminProposalsPage() {
  const session = await getSession();
  const canDelete = isSuperAdmin(session);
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
                {canDelete && <th className="py-2 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y">
              {proposals.map((p) => (
                <tr key={p.id}>
                  <td className="py-2 font-medium">{p.title}</td>
                  <td className="py-2">{p.amount.toFixed(2)}</td>
                  <td className="py-2">{p.status}</td>
                  {canDelete && (
                    <td className="py-2 text-right">
                      <DeleteButton endpoint="/api/proposals" id={p.id} />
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
