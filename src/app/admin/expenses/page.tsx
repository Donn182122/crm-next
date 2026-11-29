import { prisma } from "@/lib/prisma";
import { QuickCreateForm } from "@/components/QuickCreateForm";

export default async function AdminExpensesPage() {
  let expenses: Array<{ id: string; title: string; category: string; amount: number }> = [];
  try {
    expenses = await prisma.expense.findMany({ orderBy: { createdAt: "desc" } });
  } catch {}

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Expenses</h1>
      <QuickCreateForm
        endpoint="/api/expenses"
        buttonLabel="Add Expense"
        fields={[
          { name: "title", placeholder: "Expense Title", required: true },
          { name: "category", placeholder: "Category (e.g. hosting/software)" },
          { name: "amount", placeholder: "Amount", type: "number", required: true },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {expenses.length === 0 ? (
          <p className="text-sm text-slate-500">No expenses recorded yet.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="border-b text-slate-500">
              <tr>
                <th className="py-2">Title</th>
                <th className="py-2">Category</th>
                <th className="py-2">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {expenses.map((e) => (
                <tr key={e.id}>
                  <td className="py-2 font-medium">{e.title}</td>
                  <td className="py-2">{e.category}</td>
                  <td className="py-2">{e.amount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
