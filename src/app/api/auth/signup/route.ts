import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { signupSchema } from "@/lib/validation";
import { cleanText } from "@/lib/sanitize";
import { createToken, hashPassword, hashToken } from "@/lib/password";
import { signJwt, setAuthCookie } from "@/lib/auth";
import { appUrl, isProduction } from "@/lib/env";

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, { limit: 8, windowMs: 60_000 });
  if (limited) return limited;

  const body = signupSchema.parse(await request.json());
  const email = body.email.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
  }

  const verificationToken = createToken();
  const user = await prisma.user.create({
    data: {
      name: cleanText(body.name, 120),
      email,
      passwordHash: await hashPassword(body.password),
      department: cleanText(body.department, 120) || null,
      institution: cleanText(body.institution, 160) || null,
      verification: {
        create: {
          tokenHash: hashToken(verificationToken),
          expiresAt: new Date(Date.now() + Number(process.env.VERIFY_TOKEN_EXPIRES_HOURS || 24) * 60 * 60 * 1000)
        }
      }
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      department: true,
      institution: true
    }
  });

  const token = signJwt({ sub: user.id, email: user.email, role: user.role, name: user.name });
  const response = NextResponse.json({
    user,
    verificationUrl: isProduction() ? undefined : `${appUrl}/api/auth/verify-email?token=${verificationToken}`
  });
  setAuthCookie(response, token);
  return response;
}
