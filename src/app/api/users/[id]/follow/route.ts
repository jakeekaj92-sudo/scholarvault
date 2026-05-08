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
  if (id === user!.id) {
    return NextResponse.json({ error: "You cannot follow yourself." }, { status: 400 });
  }

  await prisma.$transaction(async (tx) => {
    const existing = await tx.follow.findUnique({
      where: { followerId_followingId: { followerId: user!.id, followingId: id } }
    });

    if (!existing) {
      await tx.follow.create({ data: { followerId: user!.id, followingId: id } });
      await tx.notification.create({
        data: {
          userId: id,
          type: "FOLLOW",
          title: "New researcher follower",
          body: `${user!.name} followed your research profile.`
        }
      });
    }
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { user, error } = await requireAuth(request);
  if (error) return error;

  const { id } = await context.params;
  await prisma.follow.deleteMany({
    where: { followerId: user!.id, followingId: id }
  });

  return NextResponse.json({ ok: true });
}
