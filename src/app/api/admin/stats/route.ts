import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const { error } = await requireAuth(request, ["ADMIN"]);
  if (error) return error;

  const [users, materials, downloads, comments, storage, categoryCounts, recentUploads] = await Promise.all([
    prisma.user.count(),
    prisma.researchMaterial.count({ where: { status: "PUBLISHED" } }),
    prisma.downloadEvent.count(),
    prisma.comment.count(),
    prisma.researchFile.aggregate({ _sum: { size: true } }),
    prisma.researchMaterial.groupBy({
      by: ["category"],
      _count: { category: true },
      orderBy: { _count: { category: "desc" } }
    }),
    prisma.researchMaterial.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      include: {
        uploadedBy: { select: { name: true, email: true } },
        files: true
      }
    })
  ]);

  return NextResponse.json({
    totals: {
      users,
      materials,
      downloads,
      comments,
      storageBytes: storage._sum.size || 0
    },
    categoryCounts,
    recentUploads
  });
}
