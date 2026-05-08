import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the ScholarVault repository team."
};

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Contact</p>
        <h1 className="academic-title mt-3 text-4xl font-semibold tracking-normal sm:text-5xl">Support for research teams</h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          Reach out for repository onboarding, storage planning, metadata migration, or institutional deployment support.
        </p>
        <div className="mt-8 grid gap-3 text-sm">
          <div className="flex items-center gap-3 rounded-md border bg-card p-4">
            <Mail className="h-4 w-4 text-primary" aria-hidden />
            repository@scholarvault.test
          </div>
          <div className="flex items-center gap-3 rounded-md border bg-card p-4">
            <MapPin className="h-4 w-4 text-primary" aria-hidden />
            Academic Research Services Office
          </div>
        </div>
      </div>
      <form className="rounded-md border bg-card p-6 shadow-soft">
        <div className="mb-5 flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" aria-hidden />
          <h2 className="font-semibold">Send a message</h2>
        </div>
        <div className="grid gap-4">
          <label className="grid gap-2 text-sm font-medium">
            Name
            <Input required placeholder="Your name" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Email
            <Input type="email" required placeholder="you@university.edu" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Message
            <Textarea required placeholder="How can the repository team help?" />
          </label>
          <Button type="submit">Send message</Button>
        </div>
      </form>
    </section>
  );
}
