import type { Metadata } from "next";
import { LibraryClient } from "@/components/research/library-client";

export const metadata: Metadata = {
  title: "Research Library",
  description: "Search, filter, preview, bookmark, cite, and download academic research materials."
};

export default function LibraryPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Research library</p>
        <h1 className="academic-title mt-3 text-4xl font-semibold tracking-normal sm:text-5xl">Search the academic archive</h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Browse papers, theses, journals, lecture notes, conference submissions, datasets, DOCX files, PDFs, and PowerPoint presentations.
        </p>
      </div>
      <LibraryClient />
    </section>
  );
}
