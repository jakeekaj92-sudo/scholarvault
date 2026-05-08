"use client";

import { ChangeEvent, DragEvent, FormEvent, useMemo, useRef, useState } from "react";
import { CheckCircle2, FileArchive, FileText, Loader2, UploadCloud, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { departments, researchCategories } from "@/types/research";
import { cn, formatBytes } from "@/lib/utils";

type UploadState = "idle" | "uploading" | "complete";

const defaultMetadata = {
  title: "",
  authors: "",
  abstract: "",
  keywords: "",
  publicationYear: String(new Date().getFullYear()),
  department: "Computer Science",
  category: "Journal Article",
  doi: "",
  citationFormat: "",
  license: "CC BY 4.0",
  language: "English"
};

export function FileUploadZone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<UploadState>("idle");
  const [metadata, setMetadata] = useState(defaultMetadata);

  const totalSize = useMemo(() => files.reduce((sum, file) => sum + file.size, 0), [files]);

  function addFiles(incoming: FileList | File[]) {
    const nextFiles = Array.from(incoming);
    const valid = nextFiles.filter((file) => {
      const allowed = /\.(pdf|ppt|pptx|doc|docx|csv|json|zip|xls|xlsx|sav|dta|rdata|parquet|png|jpe?g|txt)$/i.test(file.name);
      if (!allowed) toast.error(`${file.name} is not an approved research file type.`);
      return allowed;
    });

    setFiles((current) => [...current, ...valid].slice(0, 8));
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer.files);
  }

  function onChoose(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) addFiles(event.target.files);
  }

  function removeFile(index: number) {
    setFiles((current) => current.filter((_, fileIndex) => fileIndex !== index));
  }

  function updateField(field: keyof typeof defaultMetadata, value: string) {
    setMetadata((current) => ({ ...current, [field]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!files.length) {
      toast.error("Add at least one file before uploading.");
      return;
    }

    setStatus("uploading");
    setProgress(0);

    const formData = new FormData();
    const normalized = {
      ...metadata,
      authors: metadata.authors.split(",").map((item) => item.trim()).filter(Boolean),
      keywords: metadata.keywords.split(",").map((item) => item.trim()).filter(Boolean)
    };
    formData.append("metadata", JSON.stringify(normalized));
    files.forEach((file) => formData.append("files", file));

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/upload");
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        setProgress(Math.round((event.loaded / event.total) * 100));
      }
    };
    xhr.onload = () => {
      const ok = xhr.status >= 200 && xhr.status < 300;
      if (ok) {
        setStatus("complete");
        setProgress(100);
        toast.success("Research material uploaded successfully.");
        setFiles([]);
        setMetadata(defaultMetadata);
      } else {
        setStatus("idle");
        const error = JSON.parse(xhr.responseText || "{}")?.error || "Upload failed. Please review the form and try again.";
        toast.error(error);
      }
    };
    xhr.onerror = () => {
      setStatus("idle");
      toast.error("Network error while uploading files.");
    };
    xhr.send(formData);
  }

  return (
    <form className="grid gap-6 lg:grid-cols-[1fr_380px]" onSubmit={submit}>
      <div className="space-y-6">
        <div
          onDrop={onDrop}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          className={cn(
            "relative grid min-h-72 place-items-center rounded-md border border-dashed bg-card p-8 text-center shadow-sm transition",
            dragging && "scale-[1.01] border-primary bg-primary/5 shadow-glow"
          )}
        >
          {dragging ? <span className="absolute inset-4 rounded-md border border-primary/30" /> : null}
          <div className="relative">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-md bg-primary/10 text-primary">
              <UploadCloud className="h-8 w-8" aria-hidden />
            </div>
            <h2 className="mt-5 text-xl font-semibold">Drop research files here</h2>
            <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
              Upload PDFs, PowerPoint decks, theses, DOCX files, datasets, lecture notes, and conference papers. Up to 8 files per material.
            </p>
            <div className="mt-5">
              <input
                ref={inputRef}
                type="file"
                multiple
                className="sr-only"
                accept=".pdf,.ppt,.pptx,.doc,.docx,.csv,.json,.zip,.xls,.xlsx,.sav,.dta,.rdata,.parquet,.png,.jpg,.jpeg,.txt"
                onChange={onChoose}
              />
              <Button type="button" variant="secondary" onClick={() => inputRef.current?.click()}>
                Choose files
              </Button>
            </div>
          </div>
        </div>

        {files.length ? (
          <div className="rounded-md border bg-card p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold">Selected files</h2>
                <p className="text-sm text-muted-foreground">{files.length} files · {formatBytes(totalSize)}</p>
              </div>
              <Button type="button" variant="ghost" size="sm" onClick={() => setFiles([])}>
                Clear
              </Button>
            </div>
            <div className="mt-4 grid gap-3">
              {files.map((file, index) => (
                <div key={`${file.name}-${index}`} className="flex items-center gap-3 rounded-md bg-muted p-3">
                  <div className="grid h-10 w-10 place-items-center rounded-md bg-background">
                    {file.name.toLowerCase().endsWith(".zip") ? <FileArchive className="h-4 w-4" aria-hidden /> : <FileText className="h-4 w-4" aria-hidden />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
                  </div>
                  <Button type="button" variant="ghost" size="icon" onClick={() => removeFile(index)} aria-label={`Remove ${file.name}`}>
                    <X className="h-4 w-4" aria-hidden />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <aside className="h-fit rounded-md border bg-card p-5 shadow-sm lg:sticky lg:top-24">
        <h2 className="text-lg font-semibold">Research metadata</h2>
        <p className="mt-1 text-sm text-muted-foreground">Structured fields make the archive searchable and citation-ready.</p>

        <div className="mt-5 grid gap-4">
          <label className="grid gap-2 text-sm font-medium">
            Title
            <Input required value={metadata.title} onChange={(e) => updateField("title", e.target.value)} placeholder="Research title" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Authors
            <Input required value={metadata.authors} onChange={(e) => updateField("authors", e.target.value)} placeholder="Dr. Jane Doe, Prof. Alex Kim" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Abstract
            <Textarea required value={metadata.abstract} onChange={(e) => updateField("abstract", e.target.value)} placeholder="Concise summary of the work" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Keywords
            <Input required value={metadata.keywords} onChange={(e) => updateField("keywords", e.target.value)} placeholder="climate, policy, dataset" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-2 text-sm font-medium">
              Year
              <Input required value={metadata.publicationYear} onChange={(e) => updateField("publicationYear", e.target.value)} inputMode="numeric" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              DOI
              <Input value={metadata.doi} onChange={(e) => updateField("doi", e.target.value)} placeholder="10.xxxx/..." />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-medium">
            Department
            <select className="focus-ring h-11 rounded-md border bg-background px-3 text-sm" value={metadata.department} onChange={(e) => updateField("department", e.target.value)}>
              {departments.map((department) => (
                <option key={department}>{department}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Category
            <select className="focus-ring h-11 rounded-md border bg-background px-3 text-sm" value={metadata.category} onChange={(e) => updateField("category", e.target.value)}>
              {researchCategories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Citation format
            <Textarea value={metadata.citationFormat} onChange={(e) => updateField("citationFormat", e.target.value)} placeholder="Optional preformatted citation" />
          </label>

          {status === "uploading" ? (
            <div className="rounded-md bg-muted p-3">
              <div className="mb-2 flex items-center justify-between text-xs font-medium">
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                  Uploading
                </span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-background">
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          ) : status === "complete" ? (
            <div className="flex items-center gap-2 rounded-md bg-success/10 p-3 text-sm text-success">
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              Upload complete
            </div>
          ) : null}

          <Button type="submit" size="lg" disabled={status === "uploading"}>
            {status === "uploading" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <UploadCloud className="h-4 w-4" aria-hidden />}
            Publish to repository
          </Button>
        </div>
      </aside>
    </form>
  );
}
