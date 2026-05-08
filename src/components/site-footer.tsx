import Link from "next/link";
import { Archive, Github, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t bg-card/35">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground">
              <Archive className="h-4 w-4" aria-hidden />
            </span>
            ScholarVault
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
            A research repository workspace for academic teams that need clean uploads, fast discovery, credible previews, and durable citation records.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Platform</h2>
          <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
            <Link href="/library">Research library</Link>
            <Link href="/upload">Upload</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/admin">Admin panel</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Connect</h2>
          <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
            <Link href="/contact" className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4" aria-hidden />
              Contact
            </Link>
            <a href="https://github.com" className="inline-flex items-center gap-2">
              <Github className="h-4 w-4" aria-hidden />
              Repository
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
