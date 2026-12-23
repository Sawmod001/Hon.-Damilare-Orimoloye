/**
 * robots.txt — docs/09 ("sitemap.xml and robots.txt generated"),
 * HANDOFF Phase 5.
 *
 * Production (ROBOTS_NOINDEX unset): crawlable, with the routes that must
 * never be indexed disallowed. Staging / Vercel previews set ROBOTS_NOINDEX=1
 * (docs/DEPLOY.md) and block everything; src/app/layout.tsx emits the matching
 * <meta name="robots" content="noindex"> and src/proxy.ts sets X-Robots-Tag.
 *
 * Note: the proxy matcher already excludes robots.txt and sitemap.xml, so this
 * response carries no CSP/HSTS headers of its own — that is expected.
 */

import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  if (process.env.ROBOTS_NOINDEX === "1") {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          // Unlisted until it has ≥5 verified entries (docs/18); the page is
          // also noindex via its own metadata.
          "/achievements",
          // Sanity Studio — admin only, never indexed (studio/page.tsx).
          "/studio",
          // Webhook endpoint (src/app/api/revalidate/route.ts).
          "/api/",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
