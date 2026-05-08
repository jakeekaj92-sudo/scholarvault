import type { Metadata } from "next";
import { FileUploadZone } from "@/components/upload/file-upload-zone";

export const metadata: Metadata = {
  title: "Upload Research",
  description: "Upload research materials with structured metadata and validated file handling."
};

export default function UploadPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Upload system</p>
        <h1 className="academic-title mt-3 text-4xl font-semibold tracking-normal sm:text-5xl">Publish research materials</h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Add files, validate formats, track upload progress, and attach rich academic metadata for search and citation.
        </p>
      </div>
      <FileUploadZone />
    </section>
  );
}
