import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toApa, toBibtex, toMla } from "@/lib/citations";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const format = request.nextUrl.searchParams.get("format") || "apa";
  const material = await prisma.researchMaterial.findFirst({
    where: { OR: [{ id }, { slug: id }] }
  });

  if (!material) {
    return NextResponse.json({ error: "Research material not found." }, { status: 404 });
  }

  const citation =
    format === "bibtex" ? toBibtex(material) : format === "mla" ? toMla(material) : toApa(material);

  return NextResponse.json({ citation, format });
}
