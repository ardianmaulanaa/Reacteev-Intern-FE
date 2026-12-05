import { NextRequest, NextResponse } from "next/server";

// =====================================
// PROXY - ROUTE PROTECTION
// =====================================

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Daftar halaman publik
  const publicRoutes = ["/login", "/register"];

  const isPublicRoute = publicRoutes.includes(pathname);

  // 2. Periksa session cookie
  const session = request.cookies.get("session")?.value;

  const isAuthenticated = Boolean(session);

  // 3. Jika belum login, blokir halaman protected
  if (!isAuthenticated && !isPublicRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 4. Jika sudah login, cegah kembali ke login/register
  if (isAuthenticated && isPublicRoute) {
    return NextResponse.redirect(new URL("/files", request.url));
  }

  // 5. Jika memenuhi kondisi, lanjutkan
  return NextResponse.next();
}

// =====================================
// PROXY CONFIGURATION
// =====================================

export const config = {
  matcher: ["/files/:path*", "/dashboard/:path*", "/login", "/register"],
};
