import type React from "react";
import Link from "next/link";
import { BarChart3, Bell, BookMarked, Database, LayoutDashboard, Settings, Upload } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/upload", label: "Upload", icon: Upload },
  { href: "/library", label: "Library", icon: BookMarked },
  { href: "/admin", label: "Admin", icon: BarChart3 },
  { href: "/profile", label: "Profile", icon: Settings }
];

export function DashboardShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle: string }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[240px_1fr] lg:px-8">
      <aside className="h-fit rounded-md border bg-card p-3 shadow-sm lg:sticky lg:top-24">
        <div className="mb-3 rounded-md bg-primary/10 p-4">
          <Database className="h-5 w-5 text-primary" aria-hidden />
          <p className="mt-3 text-sm font-semibold">Repository command</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">Curate uploads, track impact, and manage academic collections.</p>
        </div>
        <nav className="grid gap-1" aria-label="Dashboard navigation">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground">
              <item.icon className="h-4 w-4" aria-hidden />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <section className="min-w-0">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="academic-title text-3xl font-semibold tracking-normal sm:text-4xl">{title}</h1>
            <p className="mt-2 text-muted-foreground">{subtitle}</p>
          </div>
          <div className="flex gap-2">
            <Link href="/upload" className={cn(buttonVariants())}>
              <Upload className="h-4 w-4" aria-hidden />
              Upload
            </Link>
            <Link href="/profile" className={cn(buttonVariants({ variant: "outline", size: "icon" }))} aria-label="Notifications" title="Notifications">
              <Bell className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
        {children}
      </section>
    </div>
  );
}
