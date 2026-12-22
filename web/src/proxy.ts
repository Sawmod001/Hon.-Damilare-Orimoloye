/**
 * Proxy — runs before every matched request (Next.js 16 renamed `middleware`
 * to `proxy`; see node_modules/next/dist/docs/messages/middleware-to-proxy.md).
 *
 * Responsibilities:
 *   1. Generate a per-request CSP nonce and publish the full policy on the
 *      REQUEST headers so Next.js can extract it during rendering and attach
 *      the nonce to framework scripts, inline scripts and styles.
 *      (node_modules/next/dist/docs/app/guides/content-security-policy.md)
 *   2. Send the same policy on the RESPONSE headers so the browser enforces it.
 *   3. Set HSTS on every response.
 *   4. Pass the nonce to server components via the `x-nonce` request header.
 *
 * Because nonces are injected during rendering, pages that use them must be
 * dynamically rendered — the root layout opts in with `connection()`.
 */

import { NextRequest, NextResponse } from "next/server";
import { generateNonce, buildCsp } from "@/lib/security/cspNonce";

export function proxy(request: NextRequest) {
  const nonce = generateNonce();
  const isDev = process.env.NODE_ENV === "development";

  const csp = buildCsp(nonce, isDev);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  // Next.js reads this request header and stamps the nonce onto the inline
  // scripts it emits. Without it the CSP blocks hydration in production.
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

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

// Apply the proxy to all routes except Next.js internals and static assets
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|fonts/).*)",
  ],
};
