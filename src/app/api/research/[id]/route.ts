import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { researchMetadataSchema } from "@/lib/validation";
import { cleanStringArray, cleanText } from "@/lib/sanitize";
import { materialInclude } from "@/lib/search";

type RouteContext = {
  params: Promise<{ id: string }>;
};

async function findMaterial(idOrSlug: string) {
  return prisma.researchMaterial.findFirst({
    where: {
      OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      status: { not: "ARCHIVED" }
    },
    include: {
      ...materialInclude(),
      versions: {
        orderBy: { number: "desc" },
        include: { files: true }
      },
      comments: {
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { id: true, name: true, title: true, institution: true } }
        },
        take: 20
      }
    }
  });
}

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const material = await findMaterial(id);

  if (!material) {
    return NextResponse.json({ error: "Research material not found." }, { status: 404 });
  }

  await prisma.researchMaterial.update({
    where: { id: material.id },
    data: {
      viewCount: { increment: 1 },
      popularityScore: { increment: 0.2 }
    }
  });

  return NextResponse.json({ material: { ...material, viewCount: material.viewCount + 1 } });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const { id } = await context.params;
  const material = await prisma.researchMaterial.findFirst({
    where: { OR: [{ id }, { slug: id }] }
  });

  if (!material) {
    return NextResponse.json({ error: "Research material not found." }, { status: 404 });
  }

  if (material.uploadedById !== user!.id && user!.role !== "ADMIN") {
    return NextResponse.json({ error: "You can only edit your own research materials." }, { status: 403 });
  }

  const raw = await request.json();
  const body = researchMetadataSchema.partial().parse({
    ...raw,
    title: raw.title ? cleanText(raw.title, 240) : undefined,
    abstract: raw.abstract ? cleanText(raw.abstract, 5000) : undefined,
    authors: raw.authors ? cleanStringArray(raw.authors, 16) : undefined,
    keywords: raw.keywords ? cleanStringArray(raw.keywords, 16) : undefined
  });

  const updated = await prisma.researchMaterial.update({
    where: { id: material.id },
    data: body,
    include: materialInclude()
  });

  return NextResponse.json({ material: updated });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const { id } = await context.params;
  const material = await prisma.researchMaterial.findFirst({
    where: { OR: [{ id }, { slug: id }] }
  });

  if (!material) {
    return NextResponse.json({ error: "Research material not found." }, { status: 404 });
  }

  if (material.uploadedById !== user!.id && user!.role !== "ADMIN") {
    return NextResponse.json({ error: "You can only archive your own research materials." }, { status: 403 });
  }

  await prisma.researchMaterial.update({
    where: { id: material.id },
    data: { status: "ARCHIVED" }
  });

  return NextResponse.json({ ok: true });
}
