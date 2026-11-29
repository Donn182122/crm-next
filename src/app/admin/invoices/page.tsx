import { prisma } from "@/lib/prisma";
import { QuickCreateForm } from "@/components/QuickCreateForm";

export default async function AdminInvoicesPage() {
  let invoices: Array<{
    id: string;
    number: string;
    amount: number;
    status: string;
    client: { name: string } | null;
  }> = [];

  try {
    invoices = await prisma.invoice.findMany({
      include: { client: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    // Database not connected yet
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Invoices</h1>
      <QuickCreateForm
        endpoint="/api/invoices"
        buttonLabel="Add Invoice"
        fields={[
          { name: "number", placeholder: "Invoice # (e.g. INV-001)", required: true },
          { name: "amount", placeholder: "Amount", type: "number" },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {invoices.length === 0 ? (
          <p className="text-sm text-slate-500">No invoices yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b text-slate-500">
                <tr>
                  <th className="py-2">Invoice #</th>
                  <th className="py-2">Client</th>
                  <th className="py-2">Amount</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {invoices.map((inv) => (
                  <tr key={inv.id}>
                    <td className="py-2 font-medium">{inv.number}</td>
                    <td className="py-2">{inv.client?.name ?? "-"}</td>
                    <td className="py-2">{inv.amount.toFixed(2)}</td>
                    <td className="py-2">{inv.status}</td>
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
