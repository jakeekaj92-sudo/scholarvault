"use client";

import { useMemo, useState } from "react";
import { Download, ExternalLink, FileText, Presentation, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { absoluteUrl, formatBytes, isOfficeDocument, isPdf } from "@/lib/utils";

type FilePreview = {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  publicUrl: string;
};

export function DocumentPreviewModal({ file, title }: { file: FilePreview; title: string }) {
  const [open, setOpen] = useState(false);
  const absolute = absoluteUrl(file.publicUrl);
  const previewUrl = useMemo(() => {
    if (isPdf(file.mimeType, file.name)) return file.publicUrl;
    if (isOfficeDocument(file.mimeType, file.name) && /^https:\/\//i.test(absolute)) {
      return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(absolute)}`;
    }
    return "";
  }, [absolute, file.mimeType, file.name, file.publicUrl]);

  return (
    <>
      <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
        Preview
      </Button>
      {open ? (
        <div className="fixed inset-0 z-[80] bg-black/60 p-3 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`Preview ${title}`}>
          <div className="mx-auto flex h-full max-w-6xl flex-col overflow-hidden rounded-md border bg-background shadow-soft">
            <div className="flex items-center justify-between gap-4 border-b px-4 py-3">
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold">{title}</h2>
                <p className="truncate text-xs text-muted-foreground">
                  {file.name} · {formatBytes(file.size)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a href={file.publicUrl} download className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-muted" aria-label="Download file" title="Download file">
                  <Download className="h-4 w-4" aria-hidden />
                </a>
                <a href={file.publicUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-muted" aria-label="Open in new tab" title="Open in new tab">
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
                <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close preview">
                  <X className="h-4 w-4" aria-hidden />
                </Button>
              </div>
            </div>

            <div className="min-h-0 flex-1 bg-muted/45">
              {previewUrl ? (
                <iframe title={title} src={previewUrl} className="h-full w-full bg-white" />
              ) : (
                <div className="grid h-full place-items-center p-8 text-center">
                  <div>
                    {file.name.toLowerCase().endsWith(".ppt") || file.name.toLowerCase().endsWith(".pptx") ? (
                      <Presentation className="mx-auto h-14 w-14 text-primary" aria-hidden />
                    ) : (
                      <FileText className="mx-auto h-14 w-14 text-primary" aria-hidden />
                    )}
                    <h3 className="mt-4 text-lg font-semibold">Preview unavailable for private local files</h3>
                    <p className="mt-2 max-w-md text-sm text-muted-foreground">
                      PDF previews render directly. PPT, PPTX, DOC, and DOCX previews use the Office viewer when the file has a public HTTPS URL.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
