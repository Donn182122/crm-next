import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import {
  LayoutDashboard,
  Calendar,
  Users,
  FolderKanban,
  CheckSquare,
  Layers,
  Repeat,
  FileText,
  CreditCard,
  Briefcase,
  Wallet,
  ShoppingCart,
  File,
  PenTool,
  BarChart3,
  StickyNote,
  MessageSquare,
  Ticket,
  BookOpen,
  Folder,
  Settings,
} from "lucide-react";

export const dynamic = "force-dynamic";

const navSections = [
  {
    label: "Workspace",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/events", label: "Events", icon: Calendar },
      { href: "/admin/clients", label: "Clients", icon: Users },
      { href: "/admin/projects", label: "Projects", icon: FolderKanban },
      { href: "/admin/tasks", label: "Tasks", icon: CheckSquare },
      { href: "/admin/leads", label: "Leads", icon: Layers },
      { href: "/admin/pipeline", label: "Lead Pipeline", icon: FolderKanban },
      { href: "/admin/subscriptions", label: "Subscriptions", icon: Repeat },
    ],
  },
  {
    label: "Business",
    items: [
      { href: "/admin/invoices", label: "Invoices", icon: FileText },
      { href: "/admin/payments", label: "Payments", icon: CreditCard },
      { href: "/admin/vendors", label: "Vendors", icon: Briefcase },
      { href: "/admin/expenses", label: "Expenses", icon: Wallet },
      { href: "/admin/estimates", label: "Estimates", icon: File },
      { href: "/admin/proposals", label: "Proposals", icon: PenTool },
      { href: "/admin/contracts", label: "Contracts", icon: FileText },
      { href: "/admin/reports", label: "Financial Reports", icon: BarChart3 },
    ],
  },
  {
    label: "Collaboration",
    items: [
      { href: "/admin/notes", label: "Notes", icon: StickyNote },
      { href: "/admin/messages", label: "Messages", icon: MessageSquare },
      { href: "/admin/team", label: "Team", icon: Users },
      { href: "/admin/support", label: "Tickets", icon: Ticket },
      { href: "/admin/knowledge-base", label: "Knowledge Base", icon: BookOpen },
      { href: "/admin/files", label: "Files", icon: Folder },
    ],
  },
  {
    label: "Administration",
    items: [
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
    <div className="min-h-screen flex bg-[#16191d] text-slate-100">
      <aside className="w-64 shrink-0 bg-[#1e2227] text-slate-200 flex flex-col border-r border-slate-800">
        <div className="px-5 py-4 border-b border-slate-800 flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-[#0d6efd] flex items-center justify-center font-bold text-white text-sm">
            G
          </div>
          <div className="min-w-0">
            <div className="font-bold text-sm tracking-tight text-white truncate">Gorenta Bus & Tours</div>
            <div className="text-[11px] text-slate-400 truncate">Enterprise CRM</div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-5">
          {navSections.map((group) => (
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
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-[#0d6efd]/15 hover:text-[#6ea8fe] transition-colors"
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
          <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-[#6ea8fe]">
            {session.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-white truncate">{session.name}</div>
            <div className="text-[11px] text-slate-400 truncate">{session.email}</div>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 bg-[#f4f6f9] text-slate-900">
        <header className="border-b border-slate-800 bg-[#1e2227] px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <span className="inline-flex items-center rounded-md bg-[#0d6efd]/20 px-2 py-0.5 text-xs font-medium text-[#6ea8fe]">
              {session.role}
            </span>
            <span>Welcome back, <strong className="text-white">{session.name}</strong></span>
          </div>
          <form action="/api/auth/logout" method="POST">
            <button
              type="submit"
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
            >
              Sign Out
            </button>
          </form>
        </header>
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto text-slate-900">{children}</main>
        <footer className="border-t border-slate-800 bg-[#1e2227] px-6 py-3 text-xs text-slate-400 flex items-center justify-between">
          <span>Gorenta Bus & Tours / Enterprise Client & Operations Management</span>
          <span>Independent workspace</span>
        </footer>
      </div>
    </div>
  );
}
