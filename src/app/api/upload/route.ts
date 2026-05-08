import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { researchMetadataSchema } from "@/lib/validation";
import { cleanStringArray, cleanText } from "@/lib/sanitize";
import { saveUploadedFile } from "@/lib/storage";
import { slugify } from "@/lib/utils";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, { limit: 20, windowMs: 60_000 });
  if (limited) return limited;

  const { user, error } = await requireAuth(request);
  if (error) return error;

  const formData = await request.formData();
  const metadataRaw = formData.get("metadata");
  const files = formData.getAll("files").filter((value): value is File => value instanceof File);

  if (!files.length) {
    return NextResponse.json({ error: "At least one research file is required." }, { status: 400 });
  }

  if (files.length > 8) {
    return NextResponse.json({ error: "Upload up to 8 files per research material." }, { status: 400 });
  }

  const metadataSource = typeof metadataRaw === "string" ? JSON.parse(metadataRaw) : {};
  const metadata = researchMetadataSchema.parse({
    ...metadataSource,
    title: cleanText(metadataSource.title, 240),
    abstract: cleanText(metadataSource.abstract, 5000),
    authors: cleanStringArray(metadataSource.authors, 16),
    keywords: cleanStringArray(metadataSource.keywords, 16)
  });

  const storedFiles = await Promise.all(files.map((file) => saveUploadedFile(file)));
  const slug = `${slugify(metadata.title)}-${Date.now()}`;

  const material = await prisma.$transaction(async (tx) => {
    const created = await tx.researchMaterial.create({
      data: {
        title: metadata.title,
        slug,
        authors: metadata.authors,
        abstract: metadata.abstract,
        keywords: metadata.keywords,
        publicationYear: metadata.publicationYear,
        department: metadata.department,
        category: metadata.category,
        citationFormat: metadata.citationFormat,
        doi: metadata.doi,
        license: metadata.license,
        language: metadata.language,
        uploadedById: user!.id
      }
    });

    const version = await tx.researchVersion.create({
      data: {
        materialId: created.id,
        number: 1,
        notes: "Initial upload"
      }
    });

    await tx.researchFile.createMany({
      data: storedFiles.map((file) => ({
        materialId: created.id,
        versionId: version.id,
        name: file.name,
        kind: file.kind,
        mimeType: file.mimeType,
        size: file.size,
        storageKey: file.storageKey,
        publicUrl: file.publicUrl,
        checksum: file.checksum
      }))
    });

    return tx.researchMaterial.findUniqueOrThrow({
      where: { id: created.id },
      include: { files: true, versions: true }
    });
  });

  return NextResponse.json({ material }, { status: 201 });
}
