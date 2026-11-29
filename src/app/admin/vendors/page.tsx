import { prisma } from "@/lib/prisma";
import { getSession, isSuperAdmin } from "@/lib/auth";
import { QuickCreateForm } from "@/components/QuickCreateForm";
import { DeleteButton } from "@/components/DeleteButton";

export default async function AdminVendorsPage() {
  const session = await getSession();
  const canDelete = isSuperAdmin(session);
  let vendors: Array<{ id: string; name: string; email: string | null; phone: string | null }> = [];
  try {
    vendors = await prisma.vendor.findMany({ orderBy: { createdAt: "desc" } });
  } catch {}

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Vendors</h1>
      <QuickCreateForm
        endpoint="/api/vendors"
        buttonLabel="Add Vendor"
        fields={[
          { name: "name", placeholder: "Vendor Name", required: true },
          { name: "email", placeholder: "Email", type: "email" },
          { name: "phone", placeholder: "Phone" },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {vendors.length === 0 ? (
          <p className="text-sm text-slate-500">No vendors yet.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="border-b text-slate-500">
              <tr>
                <th className="py-2">Name</th>
                <th className="py-2">Email</th>
                <th className="py-2">Phone</th>
                {canDelete && <th className="py-2 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y">
              {vendors.map((v) => (
                <tr key={v.id}>
                  <td className="py-2 font-medium">{v.name}</td>
                  <td className="py-2">{v.email ?? "-"}</td>
                  <td className="py-2">{v.phone ?? "-"}</td>
                  {canDelete && (
                    <td className="py-2 text-right">
                      <DeleteButton endpoint="/api/vendors" id={v.id} />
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
