import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { ratingSchema } from "@/lib/validation";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, context: RouteContext) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const { id } = await context.params;
  const { score } = ratingSchema.parse(await request.json());

  const result = await prisma.$transaction(async (tx) => {
    await tx.rating.upsert({
      where: { materialId_userId: { materialId: id, userId: user!.id } },
      update: { score },
      create: { materialId: id, userId: user!.id, score }
    });

    const aggregate = await tx.rating.aggregate({
      where: { materialId: id },
      _avg: { score: true },
      _count: { score: true }
    });

    return tx.researchMaterial.update({
      where: { id },
      data: {
        ratingAverage: aggregate._avg.score || 0,
        ratingCount: aggregate._count.score,
        popularityScore: { increment: 1 }
      },
      select: { id: true, ratingAverage: true, ratingCount: true }
    });
  });

  return NextResponse.json({ material: result });
}
