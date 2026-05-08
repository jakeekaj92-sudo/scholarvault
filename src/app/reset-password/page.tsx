import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Reset Password"
};

export default function ResetPasswordPage() {
  return (
    <section className="grid min-h-[calc(100vh-8rem)] place-items-center px-4 py-12">
      <ResetPasswordForm />
    </section>
  );
}
