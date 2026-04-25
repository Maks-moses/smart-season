import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("smartseason_token")?.value;
  const { pathname } = request.nextUrl;

  const protectedRoutes = ["/dashboard", "/fields"];
  const authRoutes = ["/login"];

  if(protectedRoutes.some((route) => pathname.startsWith(route)) && 
    !token
  ) {
    return NextResponse.redirect(new URL("/login", request.nextUrl));
  }

  if (
    authRoutes.some(route => pathname.startsWith(route)) &&
    token
  ) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  if (pathname === "/" && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/fields/:path*',],
}