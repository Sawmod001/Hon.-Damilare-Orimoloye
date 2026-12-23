import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  // ── Images ──────────────────────────────────────────────────────────────
  images: {
    // Sanity CDN + our own domain once known. No third-party photo CDNs.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
        pathname: "/images/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    // Disable static export of images for Vercel (uses Vercel Image Optimization)
    loader: "default",
  },

  // ── Logging ─────────────────────────────────────────────────────────────
  logging: {
    fetches: { fullUrl: true },
  },

  // ── TypeScript & lint ────────────────────────────────────────────────────
  typescript: {
    ignoreBuildErrors: false,
  },

  // ── Security headers (CSP requires a nonce injected per request; see
  //    src/lib/security/cspNonce.ts and src/middleware.ts) ─────────────────
  // Static headers that do NOT vary per request go here.
  // The CSP itself lives in middleware.ts so it can include a nonce.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          // HSTS also lives in src/proxy.ts (which skips robots.txt and
          // sitemap.xml), so setting it here too puts the header on EVERY
          // response — docs/DEPLOY.md "set for every response". Browsers
          // ignore HSTS over plain http, so localhost is unaffected.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      // Immutable cache for hashed static assets
      {
        source: "/_next/static/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Fonts: immutable for a year
      {
        source: "/fonts/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },

  // ── Redirects ─────────────────────────────────────────────────────────────
  async redirects() {
    return [
      // www → apex (or vice versa once domain is known)
      // TODO(tech): add www redirect once domain is confirmed
    ];
  },

  // ── Experimental ─────────────────────────────────────────────────────────
  experimental: {
    // PPR — not enabled yet; keep off until stable for this project
    ppr: false,
  },
};

export default nextConfig;
