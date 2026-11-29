import { prisma } from "@/lib/prisma";
import { getSession, isSuperAdmin } from "@/lib/auth";
import { QuickCreateForm } from "@/components/QuickCreateForm";
import { DeleteButton } from "@/components/DeleteButton";

export default async function AdminTasksPage() {
  const session = await getSession();
  const canDelete = isSuperAdmin(session);
  let tasks: Array<{
    id: string;
    title: string;
    status: string;
    priority: string;
    project: { name: string } | null;
  }> = [];

  try {
    tasks = await prisma.task.findMany({
      include: { project: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    // Database not connected yet
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Tasks</h1>
      <QuickCreateForm
        endpoint="/api/tasks"
        buttonLabel="Add Task"
        fields={[
          { name: "title", placeholder: "Task Title", required: true },
          { name: "priority", placeholder: "Priority (low/medium/high)" },
        ]}
      />
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        {tasks.length === 0 ? (
          <p className="text-sm text-slate-500">No tasks yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="border-b text-slate-500">
                <tr>
                  <th className="py-2">Task</th>
                  <th className="py-2">Project</th>
                  <th className="py-2">Priority</th>
                  <th className="py-2">Status</th>
                  {canDelete && <th className="py-2 text-right">Action</th>}
                </tr>
              </thead>
              <tbody className="divide-y">
                {tasks.map((t) => (
                  <tr key={t.id}>
                    <td className="py-2 font-medium">{t.title}</td>
                    <td className="py-2">{t.project?.name ?? "-"}</td>
                    <td className="py-2">{t.priority}</td>
                    <td className="py-2">{t.status}</td>
                    {canDelete && (
                      <td className="py-2 text-right">
                        <DeleteButton endpoint="/api/tasks" id={t.id} />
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
