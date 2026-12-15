import { NextResponse, type NextRequest } from "next/server";

// Maintenance mode sends every page to /maintenance.
// Arabic versions of the public pages live under /ar (for example /ar/about). There are no separate
// files for them: /ar/about is rewritten to /about, and the request header "x-byan-lang" tells the
// layout and metadata which language to render.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (process.env.MAINTENANCE_MODE === "true" && pathname !== "/maintenance") {
    const url = request.nextUrl.clone();
    url.pathname = "/maintenance";
    return NextResponse.rewrite(url);
  }

  const isArabic = pathname === "/ar" || pathname.startsWith("/ar/");

  // Always overwrite the header so a visitor can't send their own value
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-byan-lang", isArabic ? "ar" : "en");

  if (isArabic) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico|css|js)$).*)",
  ],
};
