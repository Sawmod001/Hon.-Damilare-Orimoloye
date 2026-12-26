/**
 * sitemap.xml — docs/09 ("sitemap.xml and robots.txt generated"),
 * HANDOFF Phase 5: "dynamic sitemap including all published posts, events,
 * initiatives, albums".
 *
 * Excluded on purpose:
 *   - /achievements — robots-disallowed and noindex until it has verified
 *     content (docs/18); a sitemap entry would contradict that.
 *   - /studio, /api/* — admin and webhook, also robots-disallowed.
 *   - /robots.txt, /sitemap.xml — not indexable URLs.
 *
 * `force-dynamic`: the CMS is the source of truth for the detail URLs, and it
 * is empty at build time (project "todo0001" does not exist yet). A sitemap
 * frozen at build would stay empty forever. Generating it per request picks up
 * new content as soon as it is published; queries.ts's circuit breaker keeps
 * the cost of an unavailable CMS to one probe per five minutes.
 */

import type { MetadataRoute } from "next";
import { FALLBACK_INITIATIVES } from "@/lib/initiative-fallback";
import { FALLBACK_POSTS } from "@/lib/news-fallback";
import {
  getAllAlbums,
  getAllEvents,
  getAllInitiatives,
  getAllPosts,
} from "@/lib/sanity/queries";
import { absoluteUrl } from "@/lib/seo/site";

export const dynamic = "force-dynamic";

/** Publishable static routes, in navigation order. */
const STATIC_ROUTES: MetadataRoute.Sitemap = [
  { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
  { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.8 },
  { url: absoluteUrl("/vision"), changeFrequency: "monthly", priority: 0.7 },
  {
    url: absoluteUrl("/initiatives"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  { url: absoluteUrl("/news"), changeFrequency: "daily", priority: 0.9 },
  { url: absoluteUrl("/events"), changeFrequency: "daily", priority: 0.9 },
  { url: absoluteUrl("/gallery"), changeFrequency: "weekly", priority: 0.7 },
  {
    url: absoluteUrl("/get-involved"),
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    url: absoluteUrl("/get-involved/youth"),
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: absoluteUrl("/get-involved/volunteer"),
    changeFrequency: "monthly",
    priority: 0.8,
  },
  { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
  { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.3 },
  { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.3 },
  { url: absoluteUrl("/cookies"), changeFrequency: "yearly", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, events, initiatives, albums] = await Promise.all([
    getAllPosts(),
    getAllEvents(),
    getAllInitiatives(),
    getAllAlbums(),
  ]);

  const entries: MetadataRoute.Sitemap = [...STATIC_ROUTES];

  for (const post of posts) {
    entries.push({
      url: absoluteUrl(`/news/${post.slug.current}`),
      lastModified: post._updatedAt ?? post.publishedAt,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  // Press fallbacks render whenever the CMS has no document for that slug
  // (news/[slug]/page.tsx), so they are real, reachable URLs.
  const cmsPostSlugs = new Set(posts.map((p) => p.slug.current));
  for (const fallback of FALLBACK_POSTS) {
    if (cmsPostSlugs.has(fallback.slug)) continue;
    entries.push({
      url: absoluteUrl(`/news/${fallback.slug}`),
      lastModified: fallback.publishedAt,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  for (const event of events) {
    // A cancelled event page stays reachable for anyone holding the link, but
    // it must not be promoted to crawlers.
    if (event.status === "cancelled") continue;
    entries.push({
      url: absoluteUrl(`/events/${event.slug.current}`),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  const cmsInitiativeSlugs = new Set(initiatives.map((i) => i.slug.current));
  for (const initiative of initiatives) {
    entries.push({
      url: absoluteUrl(`/initiatives/${initiative.slug.current}`),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }
  // A24 §5 fallbacks render whenever the CMS has no document for that slug
  // (initiatives/[slug]/page.tsx), so they are real, reachable URLs.
  for (const fallback of FALLBACK_INITIATIVES) {
    if (cmsInitiativeSlugs.has(fallback.slug)) continue;
    entries.push({
      url: absoluteUrl(`/initiatives/${fallback.slug}`),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const album of albums) {
    entries.push({
      url: absoluteUrl(`/gallery/${album.slug.current}`),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
