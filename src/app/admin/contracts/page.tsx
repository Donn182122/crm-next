import { prisma } from "@/lib/prisma";
import { getSession, isSuperAdmin } from "@/lib/auth";
import { QuickCreateForm } from "@/components/QuickCreateForm";
import { DeleteButton } from "@/components/DeleteButton";

export default async function AdminContractsPage() {
  const session = await getSession();
  const canDelete = isSuperAdmin(session);
  let contracts: Array<{ id: string; title: string; value: number; status: string }> = [];
  try {
    contracts = await prisma.contract.findMany({ orderBy: { createdAt: "desc" } });
  } catch {}

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Contracts</h1>
      <QuickCreateForm
        endpoint="/api/contracts"
        buttonLabel="Add Contract"
        fields={[
          { name: "title", placeholder: "Contract Title", required: true },
          { name: "value", placeholder: "Value", type: "number" },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {contracts.length === 0 ? (
          <p className="text-sm text-slate-500">No contracts yet.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="border-b text-slate-500">
              <tr>
                <th className="py-2">Title</th>
                <th className="py-2">Value</th>
                <th className="py-2">Status</th>
                {canDelete && <th className="py-2 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y">
              {contracts.map((c) => (
                <tr key={c.id}>
                  <td className="py-2 font-medium">{c.title}</td>
                  <td className="py-2">{c.value.toFixed(2)}</td>
                  <td className="py-2">{c.status}</td>
                  {canDelete && (
                    <td className="py-2 text-right">
                      <DeleteButton endpoint="/api/contracts" id={c.id} />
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
