"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Archive, LogOut, Menu, Search, Upload, X } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn, initials } from "@/lib/utils";

const links = [
  { href: "/library", label: "Library" },
  { href: "/about", label: "About" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/contact", label: "Contact" }
];

type User = {
  id: string;
  name: string;
  role: "ADMIN" | "USER";
} | null;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.href = "/";
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-background/82 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground shadow-glow">
            <Archive className="h-4 w-4" aria-hidden />
          </span>
          <span>ScholarVault</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          {user?.role === "ADMIN" ? (
            <Link href="/admin" className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground">
              Admin
            </Link>
          ) : null}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link href="/library" className={cn(buttonVariants({ variant: "ghost", size: "icon" }))} aria-label="Search library" title="Search library">
            <Search className="h-4 w-4" aria-hidden />
          </Link>
          <ModeToggle />
          {user ? (
            <>
              <Link href="/profile" className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-xs font-bold">
                {initials(user.name)}
              </Link>
              <Button variant="ghost" size="icon" onClick={logout} aria-label="Log out" title="Log out">
                <LogOut className="h-4 w-4" aria-hidden />
              </Button>
            </>
          ) : (
            <>
              <Link href="/login" className={cn(buttonVariants({ variant: "ghost" }))}>
                Log in
              </Link>
              <Link href="/signup" className={cn(buttonVariants())}>
                Sign up
              </Link>
            </>
          )}
          <Link href="/upload" className={cn(buttonVariants({ variant: "secondary" }))}>
            <Upload className="h-4 w-4" aria-hidden />
            Upload
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ModeToggle />
          <Button variant="ghost" size="icon" onClick={() => setOpen((value) => !value)} aria-label="Open navigation">
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </Button>
        </div>
      </div>

      {open ? (
        <div className="border-t bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted" onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/upload" className={cn(buttonVariants({ variant: "default" }), "mt-2")} onClick={() => setOpen(false)}>
              <Upload className="h-4 w-4" aria-hidden />
              Upload research
            </Link>
            {user ? (
              <Button variant="ghost" className="justify-start" onClick={logout}>
                <LogOut className="h-4 w-4" aria-hidden />
                Log out
              </Button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link href="/login" className={cn(buttonVariants({ variant: "outline" }))} onClick={() => setOpen(false)}>
                  Log in
                </Link>
                <Link href="/signup" className={cn(buttonVariants())} onClick={() => setOpen(false)}>
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
