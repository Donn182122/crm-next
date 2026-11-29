import { prisma } from "@/lib/prisma";
import { getSession, isSuperAdmin } from "@/lib/auth";
import { QuickCreateForm } from "@/components/QuickCreateForm";
import { DeleteButton } from "@/components/DeleteButton";

export default async function AdminProjectsPage() {
  const session = await getSession();
  const canDelete = isSuperAdmin(session);
  let projects: Array<{
    id: string;
    name: string;
    status: string;
    client: { name: string } | null;
  }> = [];

  try {
    projects = await prisma.project.findMany({
      include: { client: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    // Database not connected yet
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
      <QuickCreateForm
        endpoint="/api/projects"
        buttonLabel="Add Project"
        fields={[
          { name: "name", placeholder: "Project Name", required: true },
          { name: "description", placeholder: "Description" },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {projects.length === 0 ? (
          <p className="text-sm text-slate-500">No projects yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b text-slate-500">
                <tr>
                  <th className="py-2">Project Name</th>
                  <th className="py-2">Client</th>
                  <th className="py-2">Status</th>
                  {canDelete && <th className="py-2 text-right">Action</th>}
                </tr>
              </thead>
              <tbody className="divide-y">
                {projects.map((p) => (
                  <tr key={p.id}>
                    <td className="py-2 font-medium">{p.name}</td>
                    <td className="py-2">{p.client?.name ?? "-"}</td>
                    <td className="py-2">{p.status}</td>
                    {canDelete && (
                      <td className="py-2 text-right">
                        <DeleteButton endpoint="/api/projects" id={p.id} />
                      </td>
                    )}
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
