import { prisma } from "@/lib/prisma";

const STAGES = ["new", "contacted", "qualified", "proposal", "won", "lost"];

export default async function AdminPipelinePage() {
  let leads: Array<{
    id: string;
    companyName: string | null;
    firstName: string | null;
    lastName: string | null;
    email: string | null;
    status: string;
  }> = [];

  try {
    leads = await prisma.lead.findMany({ orderBy: { createdAt: "desc" } });
  } catch {
    // Database not connected yet
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Lead Pipeline</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {STAGES.map((stage) => {
          const stageLeads = leads.filter((l) => l.status === stage);
          return (
            <div key={stage} className="rounded-xl border bg-white p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {stage}
                </span>
                <span className="text-xs font-semibold bg-slate-100 px-2 py-0.5 rounded-full">
                  {stageLeads.length}
                </span>
              </div>
              <div className="space-y-2">
                {stageLeads.length === 0 ? (
                  <p className="text-xs text-slate-400">Empty</p>
                ) : (
                  stageLeads.map((l) => (
                    <div key={l.id} className="rounded-lg border p-2.5 text-xs bg-slate-50">
                      <div className="font-medium text-slate-900">
                        {l.companyName || `${l.firstName ?? ""} ${l.lastName ?? ""}`.trim()}
                      </div>
                      {l.email && <div className="text-slate-500 truncate">{l.email}</div>}
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
