import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "PHCoderz CRM — Modern Lead & Client Management",
  description:
    "Next.js + TypeScript + PostgreSQL + Prisma CRM with Website Lead API Integration.",
  openGraph: {
    title: "PHCoderz CRM",
    description: "Modern Lead & Client Management System",
    type: "website",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "PHCoderz CRM",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-xl space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          PHCoderz CRM
        </h1>
        <p className="text-slate-600">
          Built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, and PostgreSQL + Prisma.
        </p>
        <div className="pt-2">
          <Link
            href="/admin"
            className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
          >
            Go to Admin Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
