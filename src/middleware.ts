import { NextRequest, NextResponse } from "next/server";
import { authCookieName } from "@/lib/auth-constants";

const protectedRoutes = ["/dashboard", "/upload", "/profile", "/admin"];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isProtected = protectedRoutes.some((route) => pathname.startsWith(route));
  const token = request.cookies.get(authCookieName)?.value;

  if (isProtected && !token) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", pathname);
    return NextResponse.redirect(login);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/upload/:path*", "/profile/:path*", "/admin/:path*"]
};
