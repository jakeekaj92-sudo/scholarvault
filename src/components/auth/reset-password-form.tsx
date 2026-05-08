"use client";

import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { KeyRound, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function InnerResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") || "");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password })
      });
      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Unable to reset password.");
        return;
      }

      toast.success("Password updated. You can log in now.");
      window.location.href = "/login";
    } catch {
      toast.error("Unable to reach the reset service.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-md border bg-card p-6 shadow-soft">
      <div className="mb-6">
        <div className="grid h-12 w-12 place-items-center rounded-md bg-primary/10 text-primary">
          <KeyRound className="h-5 w-5" aria-hidden />
        </div>
        <h1 className="mt-4 text-2xl font-semibold">Choose a new password</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Use the secure reset link from your email to update your ScholarVault password.</p>
      </div>
      <form className="grid gap-4" onSubmit={submit}>
        <label className="grid gap-2 text-sm font-medium">
          New password
          <Input name="password" type="password" required minLength={8} placeholder="Minimum 8 characters" />
        </label>
        <Button type="submit" size="lg" disabled={loading || !token}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <KeyRound className="h-4 w-4" aria-hidden />}
          Reset password
        </Button>
      </form>
      {!token ? <p className="mt-4 text-sm text-destructive">Reset token is missing from the URL.</p> : null}
      <Link href="/login" className="mt-6 block text-sm text-muted-foreground">Back to login</Link>
    </div>
  );
}

export function ResetPasswordForm() {
  return (
    <Suspense fallback={null}>
      <InnerResetPasswordForm />
    </Suspense>
  );
}
