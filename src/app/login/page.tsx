import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Log in"
};

export default function LoginPage() {
  return (
    <section className="grid min-h-[calc(100vh-8rem)] place-items-center px-4 py-12">
      <AuthForm mode="login" />
    </section>
  );
}
