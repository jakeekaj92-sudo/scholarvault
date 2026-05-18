import jwt, { type SignOptions } from "jsonwebtoken";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requiredEnv, isProduction } from "@/lib/env";
import { authCookieName } from "@/lib/auth-constants";

export { authCookieName };

export type AuthPayload = {
  sub: string;
  email: string;
  role: Role;
  name: string;
};

export function signJwt(payload: AuthPayload) {
  const options: SignOptions = {
    expiresIn: (process.env.JWT_EXPIRES_IN || "7d") as SignOptions["expiresIn"]
  };

  return jwt.sign(payload, requiredEnv("JWT_SECRET"), {
    ...options
  });
}

export function verifyJwt(token: string) {
  try {
    return jwt.verify(token, requiredEnv("JWT_SECRET")) as AuthPayload & jwt.JwtPayload;
  } catch {
    return null;
  }
}

export function setAuthCookie(response: NextResponse, token: string) {
  response.cookies.set(authCookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProduction(),
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
}

export function clearAuthCookie(response: NextResponse) {
  response.cookies.set(authCookieName, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isProduction(),
    path: "/",
    maxAge: 0
  });
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(authCookieName)?.value;
  if (!token) return null;

  const payload = verifyJwt(token);
  if (!payload?.sub) return null;

  return prisma.user.findUnique({
    where: { id: payload.sub },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      avatarUrl: true,
      title: true,
      department: true,
      institution: true,
      bio: true,
      website: true,
      emailVerifiedAt: true,
      createdAt: true
    }
  });
}

export async function requireAuth(request: NextRequest, roles?: Role[]) {
  const token = request.cookies.get(authCookieName)?.value;
  if (!token) {
    return { user: null, error: NextResponse.json({ error: "Authentication required" }, { status: 401 }) };
  }

  const payload = verifyJwt(token);
  if (!payload?.sub) {
    return { user: null, error: NextResponse.json({ error: "Invalid or expired session" }, { status: 401 }) };
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.sub },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      title: true,
      department: true,
      institution: true
    }
  });

  if (!user) {
    return { user: null, error: NextResponse.json({ error: "User not found" }, { status: 401 }) };
  }

  if (roles?.length && !roles.includes(user.role)) {
    return { user: null, error: NextResponse.json({ error: "Insufficient permissions" }, { status: 403 }) };
  }

  return { user, error: null };
}
