import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Forgot Password"
};

export default function ForgotPasswordPage() {
  return (
    <section className="grid min-h-[calc(100vh-8rem)] place-items-center px-4 py-12">
      <AuthForm mode="forgot" />
    </section>
  );
}
