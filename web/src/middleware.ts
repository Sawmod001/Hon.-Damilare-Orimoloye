/**
 * Next.js Middleware — runs on every request at the edge.
 *
 * Responsibilities:
 *   1. Generate a per-request CSP nonce and inject it as a response header.
 *   2. Set HSTS header (must be on every response, not just static headers).
 *   3. Pass the nonce to the page via a request header so server components
 *      can read it with headers().
 *
 * The nonce is consumed in the root layout via `headers()` from 'next/headers'.
 */

import { NextRequest, NextResponse } from "next/server";
import { generateNonce, buildCsp } from "@/lib/security/cspNonce";

export function middleware(request: NextRequest) {
  const nonce = generateNonce();
  const isDev = process.env.NODE_ENV === "development";

  const csp = buildCsp(nonce, isDev);

  // Clone the request headers and add the nonce so server components can read it
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("x-csp", csp);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  // Set security headers on every response
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload"
  );

  // noindex for staging/preview environments
  if (process.env.ROBOTS_NOINDEX === "1") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

// Apply middleware to all routes except Next.js internals and static assets
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|fonts/).*)",
  ],
};
