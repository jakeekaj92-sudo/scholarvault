import { createHash, randomUUID } from "crypto";
import { mkdir, readFile, stat, writeFile } from "fs/promises";
import path from "path";
import { FileKind } from "@prisma/client";
import { maxUploadBytes } from "@/lib/env";
import { acceptedFileTypes } from "@/types/research";

const allowedMimeTypes = new Set(Object.keys(acceptedFileTypes));

export type StoredFile = {
  name: string;
  kind: FileKind;
  mimeType: string;
  size: number;
  storageKey: string;
  publicUrl: string;
  checksum: string;
};

export function getLocalUploadRoot() {
  return path.resolve(process.cwd(), process.env.LOCAL_UPLOAD_DIR || "./uploads");
}

export function inferFileKind(file: File) {
  const name = file.name.toLowerCase();
  const mime = file.type;
  if (mime === "application/pdf" || name.endsWith(".pdf")) return FileKind.PDF;
  if (name.endsWith(".ppt")) return FileKind.PPT;
  if (name.endsWith(".pptx")) return FileKind.PPTX;
  if (name.endsWith(".doc")) return FileKind.DOC;
  if (name.endsWith(".docx")) return FileKind.DOCX;
  if (name.endsWith(".csv")) return FileKind.CSV;
  if (name.endsWith(".xlsx") || name.endsWith(".xls")) return FileKind.XLSX;
  if (name.endsWith(".json")) return FileKind.JSON;
  if (name.endsWith(".zip")) return FileKind.ZIP;
  if (mime.startsWith("image/")) return FileKind.IMAGE;
  if ([".sav", ".dta", ".rdata", ".parquet"].some((ext) => name.endsWith(ext))) return FileKind.DATASET;
  return FileKind.OTHER;
}

export function validateFile(file: File) {
  if (file.size > maxUploadBytes()) {
    throw new Error(`${file.name} exceeds the ${process.env.MAX_UPLOAD_MB || 50}MB upload limit.`);
  }

  const lowerName = file.name.toLowerCase();
  const hasAllowedExtension = Object.values(acceptedFileTypes)
    .flat()
    .some((ext) => lowerName.endsWith(ext));

  const hasAllowedMime = file.type !== "application/octet-stream" && allowedMimeTypes.has(file.type);

  if (!hasAllowedMime && !hasAllowedExtension) {
    throw new Error(`${file.name} is not an approved research file type.`);
  }
}

export async function saveUploadedFile(file: File): Promise<StoredFile> {
  validateFile(file);

  const buffer = Buffer.from(await file.arrayBuffer());
  const checksum = createHash("sha256").update(buffer).digest("hex");
  const ext = path.extname(file.name).toLowerCase() || ".bin";
  const now = new Date();
  const key = `${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomUUID()}${ext}`;
  const provider = process.env.STORAGE_PROVIDER || "local";

  if (provider === "s3") {
    const { PutObjectCommand, S3Client } = await import("@aws-sdk/client-s3");
    const client = new S3Client({
      region: process.env.S3_REGION || "us-east-1",
      endpoint: process.env.S3_ENDPOINT || undefined,
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || ""
      }
    });

    await client.send(
      new PutObjectCommand({
        Bucket: process.env.S3_BUCKET,
        Key: key,
        Body: buffer,
        ContentType: file.type || "application/octet-stream",
        ContentDisposition: `inline; filename="${file.name.replace(/"/g, "")}"`
      })
    );

    const baseUrl = process.env.S3_PUBLIC_BASE_URL?.replace(/\/$/, "");
    return {
      name: file.name,
      kind: inferFileKind(file),
      mimeType: file.type || "application/octet-stream",
      size: file.size,
      storageKey: key,
      publicUrl: baseUrl ? `${baseUrl}/${key}` : `/api/storage/${key}`,
      checksum
    };
  }

  const root = getLocalUploadRoot();
  const diskPath = path.join(root, key);
  await mkdir(path.dirname(diskPath), { recursive: true });
  await writeFile(diskPath, buffer);

  return {
    name: file.name,
    kind: inferFileKind(file),
    mimeType: file.type || "application/octet-stream",
    size: file.size,
    storageKey: key,
    publicUrl: `/api/storage/${key}`,
    checksum
  };
}

export async function readLocalFile(storageKey: string) {
  const root = getLocalUploadRoot();
  const safePath = path.resolve(root, storageKey);

  if (!safePath.startsWith(root)) {
    throw new Error("Invalid storage key");
  }

  const [fileBuffer, fileStat] = await Promise.all([readFile(safePath), stat(safePath)]);
  return { fileBuffer, fileStat };
}

export async function createSignedReadUrl(storageKey: string) {
  if ((process.env.STORAGE_PROVIDER || "local") !== "s3") {
    return `/api/storage/${storageKey}`;
  }

  const { GetObjectCommand, S3Client } = await import("@aws-sdk/client-s3");
  const { getSignedUrl } = await import("@aws-sdk/s3-request-presigner");
  const client = new S3Client({
    region: process.env.S3_REGION || "us-east-1",
    endpoint: process.env.S3_ENDPOINT || undefined,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || ""
    }
  });

  return getSignedUrl(
    client,
    new GetObjectCommand({
      Bucket: process.env.S3_BUCKET,
      Key: storageKey
    }),
    { expiresIn: 60 * 10 }
  );
}
