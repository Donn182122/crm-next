import { prisma } from "@/lib/prisma";
import { QuickCreateForm } from "@/components/QuickCreateForm";

export default async function AdminTeamPage() {
  let members: Array<{ id: string; name: string; email: string; role: string }> = [];
  try {
    members = await prisma.user.findMany({
      where: {
        role: { not: "SUPERADMIN" },
        email: { not: "drey@phcoderz.com" },
      },
      select: { id: true, name: true, email: true, role: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {}

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Team</h1>
      <QuickCreateForm
        endpoint="/api/team"
        buttonLabel="Add Member"
        fields={[
          { name: "name", placeholder: "Full Name", required: true },
          { name: "email", placeholder: "Email", type: "email", required: true },
          { name: "password", placeholder: "Password", type: "password", required: true },
          { name: "role", placeholder: "Role (ADMIN/STAFF)" },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {members.length === 0 ? (
          <p className="text-sm text-slate-500">No team members yet.</p>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="border-b text-slate-500">
              <tr>
                <th className="py-2">Name</th>
                <th className="py-2">Email</th>
                <th className="py-2">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {members.map((m) => (
                <tr key={m.id}>
                  <td className="py-2 font-medium">{m.name}</td>
                  <td className="py-2">{m.email}</td>
                  <td className="py-2">{m.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
