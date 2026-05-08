import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AlertTriangle, Database, FileWarning, ShieldCheck, Users } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { StatCard } from "@/components/dashboard/stat-card";
import { Badge } from "@/components/ui/badge";
import { demoResearch } from "@/lib/demo-data";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin Panel",
  description: "Repository administration, moderation, and analytics."
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") redirect("/dashboard");

  return (
    <DashboardShell title="Admin panel" subtitle="Manage users, moderation queues, storage pressure, and repository health.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Users" value="8.7k" change="412 active this week" icon={Users} />
        <StatCard label="Published items" value="42.8k" change="186 waiting metadata review" icon={Database} />
        <StatCard label="Flagged files" value="7" change="2 require urgent review" icon={FileWarning} tone="warning" />
        <StatCard label="Security" value="Good" change="Rate limits and validation active" icon={ShieldCheck} tone="success" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-md border bg-card shadow-sm">
          <div className="border-b p-5">
            <h2 className="font-semibold">Recent repository activity</h2>
            <p className="mt-1 text-sm text-muted-foreground">Uploads and moderation signals across the archive.</p>
          </div>
          <div className="divide-y">
            {demoResearch.map((item) => (
              <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.department} · {item.publicationYear}</p>
                </div>
                <Badge tone="success">Published</Badge>
              </div>
            ))}
          </div>
        </div>
        <aside className="h-fit rounded-md border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" aria-hidden />
            <h2 className="font-semibold">Admin checklist</h2>
          </div>
          <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
            <p>Review flagged files for type mismatches and copyright concerns.</p>
            <p>Confirm email provider credentials before production launch.</p>
            <p>Run the PostgreSQL full-text search index script after database migration.</p>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
