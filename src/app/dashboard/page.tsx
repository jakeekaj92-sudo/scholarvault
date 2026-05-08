import type { Metadata } from "next";
import { Download, Eye, FileText, HardDrive, Upload, Users } from "lucide-react";
import { AnalyticsChart } from "@/components/dashboard/analytics-chart";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { StatCard } from "@/components/dashboard/stat-card";
import { ResearchCard } from "@/components/research/research-card";
import { demoResearch } from "@/lib/demo-data";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Research repository analytics and user dashboard."
};

export default function DashboardPage() {
  return (
    <DashboardShell title="Dashboard" subtitle="Monitor uploads, downloads, views, storage usage, and recent research activity.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Research files" value="42.8k" change="+12% from last month" icon={FileText} />
        <StatCard label="Downloads" value="18.4k" change="+2.1k this month" icon={Download} tone="success" />
        <StatCard label="Views" value="91.2k" change="Top traffic from library search" icon={Eye} />
        <StatCard label="Storage used" value="1.8 TB" change="68% of allocated storage" icon={HardDrive} tone="warning" />
      </div>

      <div className="mt-6">
        <AnalyticsChart />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent uploads</h2>
            <span className="text-sm text-muted-foreground">Auto-refreshed by API in production</span>
          </div>
          <div className="grid gap-4">
            {demoResearch.slice(0, 3).map((item) => (
              <ResearchCard key={item.id} item={item} compact />
            ))}
          </div>
        </div>

        <aside className="grid h-fit gap-4">
          <div className="rounded-md border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" aria-hidden />
              <h2 className="font-semibold">Collaboration</h2>
            </div>
            <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
              <p>24 new comments across active collections</p>
              <p>16 researchers followed this week</p>
              <p>9 citation exports generated today</p>
            </div>
          </div>
          <div className="rounded-md border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2">
              <Upload className="h-5 w-5 text-primary" aria-hidden />
              <h2 className="font-semibold">Storage usage</h2>
            </div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-[68%] rounded-full bg-primary" />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">1.8 TB used of 2.6 TB allocation.</p>
          </div>
        </aside>
      </div>
    </DashboardShell>
  );
}
