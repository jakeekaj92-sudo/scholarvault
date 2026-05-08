"use client";

import Link from "next/link";
import { Bookmark, Calendar, Download, Eye, FileText, Star, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { DocumentPreviewModal } from "@/components/research/document-preview-modal";
import { cn, formatBytes, formatCompactNumber } from "@/lib/utils";
import type { ResearchSummary } from "@/types/research";

export function ResearchCard({ item, compact = false }: { item: ResearchSummary; compact?: boolean }) {
  const primaryFile = item.files[0];

  return (
    <article className="group rounded-md border bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Badge tone="teal">{item.category}</Badge>
          <Badge tone="muted">{item.department}</Badge>
          {primaryFile ? <Badge tone="gold">{primaryFile.kind}</Badge> : null}
        </div>
        <Button variant="ghost" size="icon" aria-label="Bookmark research" title="Bookmark research">
          <Bookmark className="h-4 w-4" aria-hidden />
        </Button>
      </div>

      <Link href={`/research/${item.slug || item.id}`} className="mt-4 block">
        <h2 className="academic-title text-xl font-semibold leading-tight tracking-normal group-hover:text-primary">
          {item.title}
        </h2>
      </Link>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Users className="h-4 w-4" aria-hidden />
          {item.authors.slice(0, 2).join(", ")}
          {item.authors.length > 2 ? ` +${item.authors.length - 2}` : ""}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-4 w-4" aria-hidden />
          {item.publicationYear}
        </span>
      </div>

      <p className={cn("mt-4 text-sm leading-6 text-muted-foreground", compact ? "line-clamp-2" : "line-clamp-3")}>
        {item.abstract}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {item.keywords.slice(0, 4).map((keyword) => (
          <span key={keyword} className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
            {keyword}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Eye className="h-4 w-4" aria-hidden />
            {formatCompactNumber(item.viewCount)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Download className="h-4 w-4" aria-hidden />
            {formatCompactNumber(item.downloadCount)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className="h-4 w-4 fill-accent text-accent" aria-hidden />
            {item.ratingAverage.toFixed(1)}
          </span>
          {primaryFile ? (
            <span className="inline-flex items-center gap-1">
              <FileText className="h-4 w-4" aria-hidden />
              {formatBytes(primaryFile.size)}
            </span>
          ) : null}
        </div>
        <div className="flex gap-2">
          {primaryFile ? <DocumentPreviewModal file={primaryFile} title={item.title} /> : null}
          <Link href={`/research/${item.slug || item.id}`} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
