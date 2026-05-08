import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashToken } from "@/lib/password";

async function verify(token: string | null) {
  if (!token) {
    return NextResponse.json({ error: "Verification token is required." }, { status: 400 });
  }

  const record = await prisma.emailVerificationToken.findUnique({
    where: { tokenHash: hashToken(token) }
  });

  if (!record || record.usedAt || record.expiresAt < new Date()) {
    return NextResponse.json({ error: "Verification token is invalid or expired." }, { status: 400 });
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { emailVerifiedAt: new Date() }
    }),
    prisma.emailVerificationToken.update({
      where: { id: record.id },
      data: { usedAt: new Date() }
    })
  ]);

  return NextResponse.json({ ok: true });
}

export async function GET(request: NextRequest) {
  return verify(request.nextUrl.searchParams.get("token"));
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as { token?: string };
  return verify(body.token || null);
}
