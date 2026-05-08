import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validation";
import { verifyPassword } from "@/lib/password";
import { setAuthCookie, signJwt } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, { limit: 12, windowMs: 60_000 });
  if (limited) return limited;

  const body = loginSchema.parse(await request.json());
  const user = await prisma.user.findUnique({
    where: { email: body.email.toLowerCase() }
  });

  if (!user || !(await verifyPassword(body.password, user.passwordHash))) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const token = signJwt({ sub: user.id, email: user.email, role: user.role, name: user.name });
  const response = NextResponse.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      title: user.title,
      department: user.department,
      institution: user.institution
    }
  });
  setAuthCookie(response, token);
  return response;
}
