import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const isDown = process.env.MAINTENANCE_MODE === "true";
  const { pathname } = request.nextUrl;

  if (isDown && pathname !== "/maintenance") {
    const url = request.nextUrl.clone();
    url.pathname = "/maintenance";
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico|css|js)$).*)",
  ],
};