import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { appUrl, isProduction } from "@/lib/env";
import { createToken, hashToken } from "@/lib/password";
import { rateLimit } from "@/lib/rate-limit";
import { forgotPasswordSchema } from "@/lib/validation";
import { hasEmailConfig, sendEmail } from "@/lib/email";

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

    await sendEmail({
      to: user.email,
      subject: "Reset your ScholarVault password",
      text: `Use this link to reset your ScholarVault password: ${resetUrl}\n\nThis link expires in ${
        process.env.RESET_TOKEN_EXPIRES_MINUTES || 30
      } minutes. If you did not request this, you can ignore this email.`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #17202a;">
          <h2>Reset your ScholarVault password</h2>
          <p>Use the button below to choose a new password.</p>
          <p>
            <a href="${resetUrl}" style="display:inline-block;background:#0f766e;color:white;padding:12px 18px;border-radius:6px;text-decoration:none;font-weight:700;">
              Reset password
            </a>
          </p>
          <p>This link expires in ${process.env.RESET_TOKEN_EXPIRES_MINUTES || 30} minutes.</p>
          <p>If you did not request this, you can ignore this email.</p>
        </div>
      `
    });
  }

  return NextResponse.json({
    message: "If that email exists, a password reset link has been prepared.",
    emailConfigured: hasEmailConfig(),
    resetUrl: isProduction() ? undefined : resetUrl
  });
}
