import { prisma } from "@/lib/prisma";

export default async function AdminReportsPage() {
  let totalPayments = 0;
  let totalExpenses = 0;
  let unpaidInvoices = 0;

  try {
    const [payAgg, expAgg, invCount] = await Promise.all([
      prisma.payment.aggregate({ _sum: { amount: true } }),
      prisma.expense.aggregate({ _sum: { amount: true } }),
      prisma.invoice.count({ where: { status: "unpaid" } }),
    ]);
    totalPayments = payAgg._sum.amount ?? 0;
    totalExpenses = expAgg._sum.amount ?? 0;
    unpaidInvoices = invCount;
  } catch {}

  const netIncome = totalPayments - totalExpenses;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Financial Reports</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Total Revenue (Payments)</div>
          <div className="text-2xl font-bold mt-1 text-emerald-700">{totalPayments.toFixed(2)}</div>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Total Expenses</div>
          <div className="text-2xl font-bold mt-1 text-red-600">{totalExpenses.toFixed(2)}</div>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Net Income</div>
          <div className="text-2xl font-bold mt-1">{netIncome.toFixed(2)}</div>
        </div>
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="text-sm text-slate-500">Unpaid Invoices</div>
          <div className="text-2xl font-bold mt-1">{unpaidInvoices}</div>
        </div>
      </div>
    </div>
  );
}
