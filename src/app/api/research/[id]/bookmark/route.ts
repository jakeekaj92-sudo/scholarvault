import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, context: RouteContext) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const { id } = await context.params;

  await prisma.$transaction(async (tx) => {
    const existing = await tx.bookmark.findUnique({
      where: { materialId_userId: { materialId: id, userId: user!.id } }
    });

    if (!existing) {
      await tx.bookmark.create({ data: { materialId: id, userId: user!.id } });
      await tx.researchMaterial.update({
        where: { id },
        data: { bookmarkCount: { increment: 1 }, popularityScore: { increment: 0.5 } }
      });
    }
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const { id } = await context.params;
  await prisma.$transaction(async (tx) => {
    const deleted = await tx.bookmark.deleteMany({
      where: { materialId: id, userId: user!.id }
    });

    if (deleted.count) {
      await tx.researchMaterial.update({
        where: { id },
        data: { bookmarkCount: { decrement: 1 } }
      });
    }
  });

  return NextResponse.json({ ok: true });
}
