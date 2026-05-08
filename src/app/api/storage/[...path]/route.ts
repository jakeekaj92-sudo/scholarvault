import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSignedReadUrl, readLocalFile } from "@/lib/storage";

export const runtime = "nodejs";

const fallbackTypes: Record<string, string> = {
  ".pdf": "application/pdf",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".csv": "text/csv",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg"
};

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  const { path: parts } = await context.params;
  const storageKey = parts.join("/");

  if ((process.env.STORAGE_PROVIDER || "local") === "s3") {
    return NextResponse.redirect(await createSignedReadUrl(storageKey));
  }

  const file = await prisma.researchFile.findUnique({
    where: { storageKey }
  });

  const { fileBuffer, fileStat } = await readLocalFile(storageKey);
  return new NextResponse(fileBuffer, {
    headers: {
      "Content-Type": file?.mimeType || fallbackTypes[path.extname(storageKey).toLowerCase()] || "application/octet-stream",
      "Content-Length": String(fileStat.size),
      "Cache-Control": "private, max-age=3600",
      "Content-Disposition": `inline; filename="${file?.name || path.basename(storageKey)}"`
    }
  });
}
