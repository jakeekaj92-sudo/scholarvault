import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about the ScholarVault research repository platform."
};

const principles = [
  "Academic metadata stays structured and exportable.",
  "Every file has a durable preview, download, and citation path.",
  "Researchers can collaborate through ratings, comments, bookmarks, and follows.",
  "Admins get visibility into storage usage, growth, downloads, and moderation signals."
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">About ScholarVault</p>
      <h1 className="academic-title mt-3 text-4xl font-semibold tracking-normal sm:text-5xl">A durable home for serious academic work</h1>
      <p className="mt-6 text-lg leading-8 text-muted-foreground">
        ScholarVault combines the citation discipline of a research archive with the clarity of a modern SaaS dashboard. It is built for students, faculty, labs, research centers, and academic departments that need a clean way to preserve and discover scholarly files.
      </p>
      <div className="mt-10 grid gap-4">
        {principles.map((principle) => (
          <div key={principle} className="flex gap-3 rounded-md border bg-card p-4">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <p className="text-sm leading-6">{principle}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 rounded-md border bg-card p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Architecture</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          The platform uses Next.js App Router, TypeScript, Tailwind CSS, PostgreSQL, Prisma ORM, JWT cookie sessions, server-side API routes, a local/S3-compatible storage adapter, rate limiting, input sanitization, and full-text search hooks for PostgreSQL.
        </p>
      </div>
    </section>
  );
}
