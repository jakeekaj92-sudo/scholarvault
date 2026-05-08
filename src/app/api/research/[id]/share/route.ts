import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";
import { appUrl } from "@/lib/env";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, context: RouteContext) {
  const { error } = await requireAuth(request);
  if (error) return error;

  const { id } = await context.params;
  const material = await prisma.researchMaterial.findUnique({ where: { id } });

  if (!material) {
    return NextResponse.json({ error: "Research material not found." }, { status: 404 });
  }

  const share = await prisma.shareLink.create({
    data: {
      materialId: id,
      token: randomBytes(18).toString("base64url"),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30)
    }
  });

  return NextResponse.json({
    token: share.token,
    url: `${appUrl}/research/${material.slug}?share=${share.token}`,
    expiresAt: share.expiresAt
  });
}
