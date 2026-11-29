import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  FolderKanban,
  CheckSquare,
  FileText,
  Settings,
  CreditCard,
  Receipt,
  Building2,
  BarChart3,
  LifeBuoy,
  ShieldCheck,
} from "lucide-react";

export const dynamic = "force-dynamic";

const navGroups = [
  {
    label: "Main",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/leads", label: "Leads", icon: UserPlus },
      { href: "/admin/pipeline", label: "Lead Pipeline", icon: FolderKanban },
      { href: "/admin/clients", label: "Clients", icon: Users },
    ],
  },
  {
    label: "Sales",
    items: [
      { href: "/admin/estimates", label: "Estimates", icon: FileText },
      { href: "/admin/proposals", label: "Proposals", icon: FileText },
      { href: "/admin/contracts", label: "Contracts", icon: FileText },
    ],
  },
  {
    label: "Finance",
    items: [
      { href: "/admin/invoices", label: "Invoices", icon: FileText },
      { href: "/admin/payments", label: "Payments", icon: CreditCard },
      { href: "/admin/expenses", label: "Expenses", icon: Receipt },
      { href: "/admin/vendors", label: "Vendors", icon: Building2 },
      { href: "/admin/reports", label: "Financial Reports", icon: BarChart3 },
    ],
  },
  {
    label: "Operations & System",
    items: [
      { href: "/admin/projects", label: "Projects", icon: FolderKanban },
      { href: "/admin/tasks", label: "Tasks", icon: CheckSquare },
      { href: "/admin/support", label: "Support Tickets", icon: LifeBuoy },
      { href: "/admin/team", label: "Team", icon: ShieldCheck },
      { href: "/admin/settings", label: "Settings", icon: Settings },
    ],
  },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex bg-[#f4f6f9] text-slate-900">
      <aside className="w-64 shrink-0 bg-[#0f172a] text-slate-200 flex flex-col border-r border-slate-800">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-sm">
            P
          </div>
          <div>
            <div className="font-bold text-sm tracking-tight text-white">PHCoderz CRM</div>
            <div className="text-[11px] text-slate-400">Workspace</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-5">
          {navGroups.map((group) => (
            <div key={group.label}>
              <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                {group.label}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-blue-600/15 hover:text-blue-400 transition-colors"
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-blue-400">
            {session.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-white truncate">{session.name}</div>
            <div className="text-[11px] text-slate-400 truncate">{session.email}</div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b bg-white px-6 py-3.5 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
              {session.role}
            </span>
            <span>Welcome back, <strong className="text-slate-900">{session.name}</strong></span>
          </div>
          <form action="/api/auth/logout" method="POST">
            <button
              type="submit"
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Sign Out
            </button>
          </form>
        </header>
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
