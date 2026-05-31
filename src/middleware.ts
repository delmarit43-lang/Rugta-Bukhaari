import { auth } from "@/auth";
import { NextResponse } from "next/server";

// ✅ SERVER-SIDE MIDDLEWARE — protects /admin/* routes
export default auth((req) => {
  const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");
  const isAuthenticated = !!req.auth?.user;

  if (isAdminRoute && !isAuthenticated) {
    const loginUrl = new URL("/login", req.nextUrl.origin);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  // Run middleware on admin routes only (not on API, static files, etc.)
  matcher: ["/admin/:path*"],
};
