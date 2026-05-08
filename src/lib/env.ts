export const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
export const appName = process.env.NEXT_PUBLIC_APP_NAME || "ScholarVault";

export function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function maxUploadBytes() {
  const maxMb = Number(process.env.MAX_UPLOAD_MB || 50);
  return maxMb * 1024 * 1024;
}

export function isProduction() {
  return process.env.NODE_ENV === "production";
}
