import type { Metadata } from "next";
import { Bell, BookMarked, Building2, Mail, UserRound } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { demoResearch } from "@/lib/demo-data";

export const metadata: Metadata = {
  title: "Profile",
  description: "Manage researcher profile, bookmarks, and notifications."
};

export default function ProfilePage() {
  return (
    <DashboardShell title="Researcher profile" subtitle="Manage your public profile, followed researchers, bookmarks, and notification preferences.">
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <aside className="h-fit rounded-md border bg-card p-6 shadow-sm">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-primary/10 text-2xl font-bold text-primary">MB</div>
          <h2 className="mt-5 text-xl font-semibold">Dr. Marcus Bell</h2>
          <p className="mt-1 text-sm text-muted-foreground">Senior Research Fellow</p>
          <div className="mt-5 grid gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4" aria-hidden />
              researcher@scholarvault.test
            </span>
            <span className="flex items-center gap-2">
              <Building2 className="h-4 w-4" aria-hidden />
              Northbridge University
            </span>
            <span className="flex items-center gap-2">
              <UserRound className="h-4 w-4" aria-hidden />
              Public Health
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Badge tone="teal">Verified</Badge>
            <Badge tone="gold">Open science</Badge>
          </div>
        </aside>

        <div className="grid gap-6">
          <form className="rounded-md border bg-card p-6 shadow-sm">
            <h2 className="font-semibold">Profile settings</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                Name
                <Input defaultValue="Dr. Marcus Bell" />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Title
                <Input defaultValue="Senior Research Fellow" />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Department
                <Input defaultValue="Public Health" />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Institution
                <Input defaultValue="Northbridge University" />
              </label>
              <label className="grid gap-2 text-sm font-medium md:col-span-2">
                Bio
                <Textarea defaultValue="Works on reproducible evidence systems, health data governance, and academic collaboration." />
              </label>
            </div>
            <Button className="mt-5" type="submit">Save profile</Button>
          </form>

          <div className="rounded-md border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <BookMarked className="h-5 w-5 text-primary" aria-hidden />
              <h2 className="font-semibold">Bookmarks</h2>
            </div>
            <div className="mt-4 grid gap-3">
              {demoResearch.slice(0, 3).map((item) => (
                <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-muted p-3">
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.category} · {item.department}</p>
                  </div>
                  <Badge tone="muted">{item.publicationYear}</Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-md border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" aria-hidden />
              <h2 className="font-semibold">Notifications</h2>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Email verification, comments, downloads, ratings, and researcher follows are modeled in the database and exposed through the API layer.</p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
