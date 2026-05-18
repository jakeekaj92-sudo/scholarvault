"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Copy, Loader2, LogIn, Mail, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Mode = "login" | "signup" | "forgot";

export function AuthForm({ mode }: { mode: Mode }) {
  const [loading, setLoading] = useState(false);
  const [resetUrl, setResetUrl] = useState("");
  const [emailConfigured, setEmailConfigured] = useState(true);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const body = Object.fromEntries(form.entries());
    const endpoint = mode === "login" ? "/api/auth/login" : mode === "signup" ? "/api/auth/signup" : "/api/auth/forgot-password";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Something went wrong.");
        return;
      }

      if (mode === "forgot") {
        setResetUrl(data.resetUrl || "");
        setEmailConfigured(Boolean(data.emailConfigured));
        toast.success(data.emailConfigured ? "Reset email sent." : "Reset link prepared for local testing.");
        return;
      }

      toast.success("Welcome to ScholarVault.");
      window.location.href = "/dashboard";
    } catch {
      toast.error("Unable to reach the authentication service.");
    } finally {
      setLoading(false);
    }
  }

  const copy = {
    login: {
      title: "Log in",
      subtitle: "Access your research dashboard, bookmarks, uploads, and review activity.",
      action: "Log in",
      icon: LogIn
    },
    signup: {
      title: "Create account",
      subtitle: "Start organizing research materials with searchable metadata and file previews.",
      action: "Create account",
      icon: UserPlus
    },
    forgot: {
      title: "Reset password",
      subtitle: "Enter your email and ScholarVault will prepare a secure reset link.",
      action: "Send reset link",
      icon: Mail
    }
  }[mode];
  const Icon = copy.icon;

  return (
    <div className="mx-auto w-full max-w-md rounded-md border bg-card p-6 shadow-soft">
      <div className="mb-6">
        <div className="grid h-12 w-12 place-items-center rounded-md bg-primary/10 text-primary">
          <Icon className="h-5 w-5" aria-hidden />
        </div>
        <h1 className="mt-4 text-2xl font-semibold">{copy.title}</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy.subtitle}</p>
      </div>

      <form className="grid gap-4" onSubmit={submit}>
        {mode === "signup" ? (
          <>
            <label className="grid gap-2 text-sm font-medium">
              Full name
              <Input name="name" required placeholder="Dr. Ada Lovelace" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Department
              <Input name="department" placeholder="Computer Science" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Institution
              <Input name="institution" placeholder="Northbridge University" />
            </label>
          </>
        ) : null}
        <label className="grid gap-2 text-sm font-medium">
          Email
          <Input name="email" type="email" required placeholder="you@university.edu" />
        </label>
        {mode !== "forgot" ? (
          <label className="grid gap-2 text-sm font-medium">
            Password
            <Input name="password" type="password" required minLength={8} placeholder="Minimum 8 characters" />
          </label>
        ) : null}
        <Button type="submit" size="lg" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Icon className="h-4 w-4" aria-hidden />}
          {copy.action}
        </Button>
      </form>

      {mode === "forgot" && resetUrl ? (
        <div className="mt-5 rounded-md border bg-muted p-4">
          <p className="text-sm font-semibold">{emailConfigured ? "Email sent" : "Local test reset link"}</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            SMTP is not configured, so the app shows the link here during development.
          </p>
          <div className="mt-3 flex gap-2">
            <Input readOnly value={resetUrl} className="text-xs" />
            <Button
              type="button"
              variant="secondary"
              size="icon"
              aria-label="Copy reset link"
              onClick={async () => {
                await navigator.clipboard.writeText(resetUrl);
                toast.success("Reset link copied.");
              }}
            >
              <Copy className="h-4 w-4" aria-hidden />
            </Button>
          </div>
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm text-muted-foreground">
        {mode !== "login" ? <Link href="/login">Back to login</Link> : <Link href="/forgot-password">Forgot password?</Link>}
        {mode !== "signup" ? <Link href="/signup">Create account</Link> : <Link href="/login">Already have an account?</Link>}
      </div>
    </div>
  );
}
