import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Download, FileText, Quote, Star, Users } from "lucide-react";
import { DocumentPreviewModal } from "@/components/research/document-preview-modal";
import { ResearchActions } from "@/components/research/research-actions";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { demoResearch } from "@/lib/demo-data";
import { cn, formatBytes, formatCompactNumber } from "@/lib/utils";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const item = demoResearch.find((entry) => entry.slug === id || entry.id === id);
  return {
    title: item?.title || "Research Detail",
    description: item?.abstract || "Research material detail page"
  };
}

export default async function ResearchDetailPage({ params }: PageProps) {
  const { id } = await params;
  const item = demoResearch.find((entry) => entry.slug === id || entry.id === id) || demoResearch[0];
  const primaryFile = item.files[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/library" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to library
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <article className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <Badge tone="teal">{item.category}</Badge>
            <Badge tone="muted">{item.department}</Badge>
            {primaryFile ? <Badge tone="gold">{primaryFile.kind}</Badge> : null}
          </div>
          <h1 className="academic-title mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">{item.title}</h1>
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Users className="h-4 w-4" aria-hidden />
              {item.authors.join(", ")}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4" aria-hidden />
              {item.publicationYear}
            </span>
            <span className="inline-flex items-center gap-2">
              <Download className="h-4 w-4" aria-hidden />
              {formatCompactNumber(item.downloadCount)} downloads
            </span>
            <span className="inline-flex items-center gap-2">
              <Star className="h-4 w-4 fill-accent text-accent" aria-hidden />
              {item.ratingAverage.toFixed(1)} rating
            </span>
          </div>

          <div className="mt-8 rounded-md border bg-card p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Abstract</h2>
            <p className="mt-3 leading-8 text-muted-foreground">{item.abstract}</p>
          </div>

          <div className="mt-6 rounded-md border bg-card p-6 shadow-sm">
            <h2 className="text-lg font-semibold">Files</h2>
            <div className="mt-4 grid gap-3">
              {item.files.map((file) => (
                <div key={file.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-muted p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-md bg-background">
                      <FileText className="h-4 w-4 text-primary" aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.kind} · {formatBytes(file.size)}</p>
                    </div>
                  </div>
                  <DocumentPreviewModal file={file} title={item.title} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-md border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <Quote className="h-5 w-5 text-primary" aria-hidden />
              <h2 className="text-lg font-semibold">Citation</h2>
            </div>
            <pre className="mt-4 overflow-x-auto rounded-md bg-muted p-4 text-sm leading-6 text-muted-foreground">
{`${item.authors.join(", ")}. (${item.publicationYear}). ${item.title}. ${item.category}, ${item.department}.${item.doi ? ` https://doi.org/${item.doi}` : ""}`}
            </pre>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link href={`/api/research/${item.id}/citation?format=apa`} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>APA</Link>
              <Link href={`/api/research/${item.id}/citation?format=mla`} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>MLA</Link>
              <Link href={`/api/research/${item.id}/citation?format=bibtex`} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>BibTeX</Link>
            </div>
          </div>
        </article>

        <aside className="h-fit lg:sticky lg:top-24">
          <ResearchActions materialId={item.id} fallbackUrl={primaryFile?.publicUrl || "/library"} />
          <div className="mt-4 rounded-md border bg-card p-5 shadow-sm">
            <h2 className="text-sm font-semibold">Keywords</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.keywords.map((keyword) => (
                <span key={keyword} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">{keyword}</span>
              ))}
            </div>
          </div>
          <div className="mt-4 rounded-md border bg-card p-5 shadow-sm">
            <h2 className="text-sm font-semibold">Researcher</h2>
            <p className="mt-2 font-medium">{item.uploadedBy?.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{item.uploadedBy?.title} · {item.uploadedBy?.institution}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
