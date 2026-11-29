import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const url = request.nextUrl;

  // There are no dedicated country-filtered or query-filtered /jobs portals.
  // Permanently redirect /jobs?country=... and /jobs?q=... cleanly to /jobs (no query string).
  if (
    url.pathname === "/jobs" &&
    (url.searchParams.has("country") || url.searchParams.has("q"))
  ) {
    const cleanUrl = new URL("/jobs", request.url);
    return NextResponse.redirect(cleanUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/jobs"],
};

