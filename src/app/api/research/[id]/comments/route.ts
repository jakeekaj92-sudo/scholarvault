import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { commentSchema } from "@/lib/validation";
import { cleanText } from "@/lib/sanitize";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const comments = await prisma.comment.findMany({
    where: { materialId: id },
    include: {
      user: { select: { id: true, name: true, title: true, institution: true } }
    },
    orderBy: { createdAt: "desc" },
    take: 100
  });

  return NextResponse.json({ comments });
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const { id } = await context.params;
  const body = commentSchema.parse(await request.json());
  const material = await prisma.researchMaterial.findUnique({ where: { id } });

  if (!material) {
    return NextResponse.json({ error: "Research material not found." }, { status: 404 });
  }

  const comment = await prisma.comment.create({
    data: {
      materialId: id,
      userId: user!.id,
      body: cleanText(body.body, 1200)
    },
    include: {
      user: { select: { id: true, name: true, title: true, institution: true } }
    }
  });

  if (material.uploadedById !== user!.id) {
    await prisma.notification.create({
      data: {
        userId: material.uploadedById,
        type: "COMMENT",
        title: "New research comment",
        body: `${user!.name} commented on "${material.title}".`
      }
    });
  }

  return NextResponse.json({ comment }, { status: 201 });
}
