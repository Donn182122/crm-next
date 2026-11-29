import { prisma } from "@/lib/prisma";
import { getSession, isSuperAdmin } from "@/lib/auth";
import { QuickCreateForm } from "@/components/QuickCreateForm";
import { DeleteButton } from "@/components/DeleteButton";

export default async function AdminPaymentsPage() {
  const session = await getSession();
  const canDelete = isSuperAdmin(session);
  let payments: Array<{ id: string; reference: string; amount: number; method: string }> = [];
  try {
    payments = await prisma.payment.findMany({ orderBy: { createdAt: "desc" } });
  } catch {}

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Payments</h1>
      <QuickCreateForm
        endpoint="/api/payments"
        buttonLabel="Record Payment"
        fields={[
          { name: "reference", placeholder: "Reference # (e.g. PAY-001)", required: true },
          { name: "amount", placeholder: "Amount", type: "number", required: true },
          { name: "method", placeholder: "Method (bank_transfer/gcash/card)" },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {payments.length === 0 ? (
          <p className="text-sm text-slate-500">No payments recorded yet.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="border-b text-slate-500">
              <tr>
                <th className="py-2">Reference</th>
                <th className="py-2">Method</th>
                <th className="py-2">Amount</th>
                {canDelete && <th className="py-2 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y">
              {payments.map((p) => (
                <tr key={p.id}>
                  <td className="py-2 font-medium">{p.reference}</td>
                  <td className="py-2">{p.method}</td>
                  <td className="py-2">{p.amount.toFixed(2)}</td>
                  {canDelete && (
                    <td className="py-2 text-right">
                      <DeleteButton endpoint="/api/payments" id={p.id} />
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
