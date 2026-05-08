import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { researchMetadataSchema } from "@/lib/validation";
import { cleanStringArray, cleanText } from "@/lib/sanitize";
import { slugify } from "@/lib/utils";
import { searchResearch } from "@/lib/search";
import type { ResearchSort } from "@/types/research";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const q = params.get("q") || undefined;
  const year = params.get("year") ? Number(params.get("year")) : undefined;
  const category = params.get("category") || undefined;
  const author = params.get("author") || undefined;
  const fileType = params.get("fileType") || undefined;
  const tag = params.get("tag") || undefined;
  const sort = (params.get("sort") || "newest") as ResearchSort;
  const take = Number(params.get("take") || 12);
  const skip = Number(params.get("skip") || 0);

  const [items, total, categories] = await Promise.all([
    searchResearch({ q, year, category, author, fileType, tag, sort, take, skip }),
    prisma.researchMaterial.count({
      where: { status: "PUBLISHED", isPublic: true }
    }),
    prisma.researchMaterial.groupBy({
      by: ["category"],
      where: { status: "PUBLISHED", isPublic: true },
      _count: { category: true },
      orderBy: { _count: { category: "desc" } }
    })
  ]);

  return NextResponse.json({ items, total, facets: { categories } });
}

export async function POST(request: NextRequest) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const raw = await request.json();
  const body = researchMetadataSchema.parse({
    ...raw,
    title: cleanText(raw.title, 240),
    abstract: cleanText(raw.abstract, 5000),
    authors: cleanStringArray(raw.authors, 16),
    keywords: cleanStringArray(raw.keywords, 16)
  });

  const baseSlug = slugify(body.title);
  const material = await prisma.researchMaterial.create({
    data: {
      title: body.title,
      slug: `${baseSlug}-${Date.now()}`,
      authors: body.authors,
      abstract: body.abstract,
      keywords: body.keywords,
      publicationYear: body.publicationYear,
      department: body.department,
      category: body.category,
      citationFormat: body.citationFormat,
      doi: body.doi,
      license: body.license,
      language: body.language,
      uploadedById: user!.id,
      versions: {
        create: {
          number: 1,
          notes: "Metadata record created"
        }
      }
    }
  });

  return NextResponse.json({ material }, { status: 201 });
}
