import { ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { CategoryGrid } from "@/components/landing/category-grid";
import { Hero } from "@/components/landing/hero";
import { RecentCarousel } from "@/components/landing/recent-carousel";

const features = [
  {
    icon: Workflow,
    title: "Metadata-first organization",
    description: "Capture title, authors, abstract, keywords, DOI, department, category, publication year, license, and version history."
  },
  {
    icon: Sparkles,
    title: "Search-focused discovery",
    description: "Combine full-text search, filters, AI-style suggestions, trending sections, and recent uploads for fast academic retrieval."
  },
  {
    icon: ShieldCheck,
    title: "Secure collaboration",
    description: "JWT sessions, role-based admin access, rate limiting, sanitized input, bookmarks, comments, ratings, and share-ready citations."
  }
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-md border bg-card p-6 shadow-sm">
              <div className="grid h-11 w-11 place-items-center rounded-md bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" aria-hidden />
              </div>
              <h2 className="mt-5 font-semibold">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
      <RecentCarousel />
    </>
  );
}
