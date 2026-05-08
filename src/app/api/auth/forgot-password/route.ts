import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { appUrl, isProduction } from "@/lib/env";
import { createToken, hashToken } from "@/lib/password";
import { rateLimit } from "@/lib/rate-limit";
import { forgotPasswordSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, { limit: 5, windowMs: 60_000 });
  if (limited) return limited;

  const { email } = forgotPasswordSchema.parse(await request.json());
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  let resetUrl: string | undefined;

  if (user) {
    const resetToken = createToken();
    await prisma.passwordResetToken.create({
      data: {
        tokenHash: hashToken(resetToken),
        userId: user.id,
        expiresAt: new Date(Date.now() + Number(process.env.RESET_TOKEN_EXPIRES_MINUTES || 30) * 60 * 1000)
      }
    });
    resetUrl = `${appUrl}/reset-password?token=${resetToken}`;
  }

  return NextResponse.json({
    message: "If that email exists, a password reset link has been prepared.",
    resetUrl: isProduction() ? undefined : resetUrl
  });
}
