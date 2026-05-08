import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSignedReadUrl } from "@/lib/storage";
import { verifyJwt } from "@/lib/auth";
import { authCookieName } from "@/lib/auth-constants";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const fileId = request.nextUrl.searchParams.get("fileId") || undefined;
  const file = await prisma.researchFile.findFirst({
    where: {
      materialId: id,
      id: fileId
    }
  });

  if (!file) {
    return NextResponse.json({ error: "Download file not found." }, { status: 404 });
  }

  const token = request.cookies.get(authCookieName)?.value;
  const payload = token ? verifyJwt(token) : null;
  const ip = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "local";
  const ipHash = createHash("sha256").update(ip).digest("hex");

  await prisma.$transaction([
    prisma.downloadEvent.create({
      data: {
        materialId: id,
        userId: payload?.sub,
        ipHash
      }
    }),
    prisma.researchMaterial.update({
      where: { id },
      data: {
        downloadCount: { increment: 1 },
        popularityScore: { increment: 1.4 }
      }
    })
  ]);

  return NextResponse.json({
    url: await createSignedReadUrl(file.storageKey),
    fileName: file.name
  });
}
