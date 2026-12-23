/**
 * GROQ queries — all data fetching goes through this file.
 * Returns typed, Zod-validated data. Each query has a matching Zod schema.
 * Empty / null results are handled by callers using the designed empty states.
 */

import { z } from "zod";
import { client as sanityClient } from "./client";

// Set once per process so an unavailable CMS logs a single short line instead
// of one full HTTP dump per query.
let cmsUnavailableLogged = false;

// Circuit breaker (Phase 4): probing a missing/unreachable CMS costs one
// network round trip per request (~1 s from this network), which dominated
// TTFB in Lighthouse. After a failure, skip further probes for 5 minutes and
// go straight to the designed empty states — one request per window pays the
// probe instead of every request. A successful response resets the breaker,
// so a CMS created later is picked up without a restart.
const CMS_PROBE_COOLDOWN_MS = 5 * 60_000;
let cmsProbeAllowedAt = 0;

const client = {
  ...sanityClient,
  async fetch(
    query: string,
    params: Record<string, unknown> = {},
    options?: unknown
  ) {
    // CMS known-unavailable: return the empty state without a network call.
    if (Date.now() < cmsProbeAllowedAt) return null;
    try {
      const fetch = (sanityClient.fetch as unknown as (
        query: string,
        params: Record<string, unknown>,
        options?: unknown
      ) => Promise<any>).bind(sanityClient);
      const result = await fetch(query, params, options);
      cmsProbeAllowedAt = 0; // CMS answered — allow future probes
      return result;
    } catch (error) {
      cmsProbeAllowedAt = Date.now() + CMS_PROBE_COOLDOWN_MS;
      // One short line, once per process: a missing/unreachable CMS must not
      // flood the build or request log with full HTTP response dumps.
      if (!cmsUnavailableLogged) {
        cmsUnavailableLogged = true;
        const message = error instanceof Error ? error.message : String(error);
        console.warn(
          `[Sanity] CMS unavailable, using empty states: ${message.split("\n")[0]}`
        );
      }
      return null;
    }
  },
};

// ── Schema fragments ──────────────────────────────────────────────────────

export const SanityImageSchema = z.object({
  _type: z.literal("image"),
  asset: z.object({ _ref: z.string(), _type: z.literal("reference") }),
  alt: z.string().optional(),
  caption: z.string().optional(),
  hotspot: z
    .object({ x: z.number(), y: z.number(), height: z.number(), width: z.number() })
    .optional(),
  crop: z
    .object({ top: z.number(), bottom: z.number(), left: z.number(), right: z.number() })
    .optional(),
});

export const SlugSchema = z.object({ current: z.string() });

// ── SiteSettings ──────────────────────────────────────────────────────────

export const SiteSettingsSchema = z.object({
  _id: z.string(),
  siteName: z.string(),
  roles: z.array(
    z.object({
      title: z.string(),
      organisation: z.string(),
      period: z.string().optional(),
    })
  ).optional(),
  socialLinks: z
    .array(z.object({ platform: z.string(), url: z.string().url() }))
    .optional(),
  contactEmail: z.string().optional(),
  defaultOgImage: SanityImageSchema.optional(),
  heroImage: SanityImageSchema.optional(),
  heroImageStatus: z.enum(["interim", "final"]).optional(),
  youthFormUrl: z.string().url().optional(),
  volunteerFormUrl: z.string().url().optional(),
  eventFormUrl: z.string().url().optional(),
});

export type SiteSettings = z.infer<typeof SiteSettingsSchema>;

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const data = await client.fetch(
    `*[_type == "siteSettings"][0]{
      _id, siteName, roles, socialLinks, contactEmail,
      defaultOgImage, heroImage, heroImageStatus,
      youthFormUrl, volunteerFormUrl, eventFormUrl
    }`,
    {},
    { next: { tags: ["siteSettings"] } }
  );
  if (!data) return null;
  const result = SiteSettingsSchema.safeParse(data);
  if (!result.success) {
    console.warn("[getSiteSettings] Validation failed:", result.error.flatten());
    return null;
  }
  return result.data;
}

// ── Posts (News) ───────────────────────────────────────────────────────────

export const PostCardSchema = z.object({
  _id: z.string(),
  /** Document modification time — feeds Article `dateModified` (docs/09). */
  _updatedAt: z.string().optional(),
  title: z.string(),
  slug: SlugSchema,
  publishedAt: z.string(),
  category: z.string().optional(),
  summary: z.string().max(160).optional(),
  coverImage: SanityImageSchema.optional(),
});

export type PostCard = z.infer<typeof PostCardSchema>;

export const PostSchema = PostCardSchema.extend({
  body: z.array(z.unknown()).optional(), // Portable Text — rendered by PortableText component
  relatedEvent: z.object({ slug: SlugSchema }).optional(),
  relatedInitiative: z.object({ slug: SlugSchema }).optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().max(160).optional(),
});

export type Post = z.infer<typeof PostSchema>;

export async function getLatestPosts(limit = 3): Promise<PostCard[]> {
  const data = await client.fetch(
    `*[_type == "post" && status == "published"] | order(publishedAt desc) [0...$limit] {
      _id, _updatedAt, title, slug, publishedAt, category, summary, coverImage
    }`,
    { limit: limit - 1 },
    { next: { tags: ["post"] } }
  );
  return z.array(PostCardSchema).parse(data ?? []);
}

export async function getAllPosts(): Promise<PostCard[]> {
  const data = await client.fetch(
    `*[_type == "post" && status == "published"] | order(publishedAt desc) {
      _id, _updatedAt, title, slug, publishedAt, category, summary, coverImage
    }`,
    {},
    { next: { tags: ["post"] } }
  );
  return z.array(PostCardSchema).parse(data ?? []);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const data = await client.fetch(
    `*[_type == "post" && slug.current == $slug && status == "published"][0] {
      _id, _updatedAt, title, slug, publishedAt, category, summary, coverImage,
      body, relatedEvent->{ slug }, relatedInitiative->{ slug },
      seoTitle, seoDescription
    }`,
    { slug },
    { next: { tags: [`post:${slug}`] } }
  );
  if (!data) return null;
  const result = PostSchema.safeParse(data);
  if (!result.success) {
    console.warn(`[getPostBySlug] Validation failed for slug "${slug}":`, result.error.flatten());
    return null;
  }
  return result.data;
}

// ── Events ────────────────────────────────────────────────────────────────

export const EventCardSchema = z.object({
  _id: z.string(),
  title: z.string(),
  slug: SlugSchema,
  startDate: z.string(),
  endDate: z.string().optional(),
  venue: z.string().optional(),
  address: z.string().optional(),
  summary: z.string().max(160).optional(),
  coverImage: SanityImageSchema.optional(),
  rsvpUrl: z.string().url().optional(),
  status: z.enum(["upcoming", "past", "cancelled"]).optional(),
});

export type EventCard = z.infer<typeof EventCardSchema>;

export const EventSchema = EventCardSchema.extend({
  body: z.array(z.unknown()).optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().max(160).optional(),
});

export type Event = z.infer<typeof EventSchema>;

export async function getUpcomingEvents(limit = 1): Promise<EventCard[]> {
  const now = new Date().toISOString();
  const data = await client.fetch(
    `*[_type == "event" && startDate > $now] | order(startDate asc) [0...$limit] {
      _id, title, slug, startDate, endDate, venue, address, summary, coverImage, rsvpUrl, status
    }`,
    { now, limit: limit - 1 },
    { next: { tags: ["event"] } }
  );
  return z.array(EventCardSchema).parse(data ?? []);
}

export async function getAllEvents(): Promise<EventCard[]> {
  const data = await client.fetch(
    `*[_type == "event"] | order(startDate desc) {
      _id, title, slug, startDate, endDate, venue, address, summary, coverImage, rsvpUrl, status
    }`,
    {},
    { next: { tags: ["event"] } }
  );
  return z.array(EventCardSchema).parse(data ?? []);
}

export async function getEventBySlug(slug: string): Promise<Event | null> {
  const data = await client.fetch(
    `*[_type == "event" && slug.current == $slug][0] {
      _id, title, slug, startDate, endDate, venue, address, summary,
      coverImage, rsvpUrl, status, body, seoTitle, seoDescription
    }`,
    { slug },
    { next: { tags: [`event:${slug}`] } }
  );
  if (!data) return null;
  const result = EventSchema.safeParse(data);
  if (!result.success) {
    console.warn(`[getEventBySlug] Validation failed for slug "${slug}":`, result.error.flatten());
    return null;
  }
  return result.data;
}

// ── Initiatives ───────────────────────────────────────────────────────────

export const InitiativeCardSchema = z.object({
  _id: z.string(),
  title: z.string(),
  slug: SlugSchema,
  summary: z.string().max(160),
  category: z.string().optional(),
  coverImage: SanityImageSchema.optional(),
  featured: z.boolean().optional(),
});

export type InitiativeCard = z.infer<typeof InitiativeCardSchema>;

export const InitiativeSchema = InitiativeCardSchema.extend({
  body: z.array(z.unknown()).optional(),
  highlights: z
    .array(
      z.object({
        date: z.string(),
        description: z.string(),
        source: z.string().optional(),
        sourceUrl: z.string().url().optional(),
      })
    )
    .optional(),
  rsvpUrl: z.string().url().optional(),
  inTheNews: z
    .array(z.object({ title: z.string(), outlet: z.string(), url: z.string().url(), date: z.string().optional() }))
    .optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().max(160).optional(),
});

export type Initiative = z.infer<typeof InitiativeSchema>;

export async function getFeaturedInitiatives(limit = 3): Promise<InitiativeCard[]> {
  const data = await client.fetch(
    `*[_type == "initiative" && featured == true] | order(_createdAt asc) [0...$limit] {
      _id, title, slug, summary, category, coverImage, featured
    }`,
    { limit: limit - 1 },
    { next: { tags: ["initiative"] } }
  );
  return z.array(InitiativeCardSchema).parse(data ?? []);
}

export async function getAllInitiatives(): Promise<InitiativeCard[]> {
  const data = await client.fetch(
    `*[_type == "initiative"] | order(_createdAt asc) {
      _id, title, slug, summary, category, coverImage, featured
    }`,
    {},
    { next: { tags: ["initiative"] } }
  );
  return z.array(InitiativeCardSchema).parse(data ?? []);
}

export async function getInitiativeBySlug(slug: string): Promise<Initiative | null> {
  const data = await client.fetch(
    `*[_type == "initiative" && slug.current == $slug][0] {
      _id, title, slug, summary, category, coverImage, featured,
      body, highlights, rsvpUrl, inTheNews, seoTitle, seoDescription
    }`,
    { slug },
    { next: { tags: [`initiative:${slug}`] } }
  );
  if (!data) return null;
  const result = InitiativeSchema.safeParse(data);
  if (!result.success) {
    console.warn(`[getInitiativeBySlug] Validation failed for slug "${slug}":`, result.error.flatten());
    return null;
  }
  return result.data;
}

// ── Highlights (home + about) ──────────────────────────────────────────────

export const HighlightSchema = z.object({
  _id: z.string(),
  date: z.string(),
  description: z.string(),
  source: z.string().min(1), // Required: source is not optional (docs/18 policy)
  sourceUrl: z.string().url().optional(),
  initiative: z.object({ title: z.string(), slug: SlugSchema }).optional(),
});

export type Highlight = z.infer<typeof HighlightSchema>;

export async function getHighlights(limit = 5): Promise<Highlight[]> {
  const data = await client.fetch(
    `*[_type == "highlight"] | order(date desc) [0...$limit] {
      _id, date, description, source, sourceUrl, initiative->{ title, slug }
    }`,
    { limit: limit - 1 },
    { next: { tags: ["highlight"] } }
  );
  return z.array(HighlightSchema).parse(data ?? []);
}

// ── Albums (Gallery) ───────────────────────────────────────────────────────

export const PhotoSchema = z.object({
  _key: z.string(),
  image: SanityImageSchema,
  alt: z.string().min(1), // Required
  caption: z.string().min(1), // Required: PLACE · EVENT · MONTH YEAR
  credit: z.string().optional(),
  consentConfirmed: z.boolean(),
});

export type Photo = z.infer<typeof PhotoSchema>;

export const AlbumCardSchema = z.object({
  _id: z.string(),
  title: z.string(),
  slug: SlugSchema,
  date: z.string(),
  place: z.string().optional(),
  coverImage: SanityImageSchema.optional(),
  photoCount: z.number().optional(),
});

export type AlbumCard = z.infer<typeof AlbumCardSchema>;

export const AlbumSchema = AlbumCardSchema.extend({
  photos: z.array(PhotoSchema).optional(),
});

export type Album = z.infer<typeof AlbumSchema>;

export async function getAlbumStrip(limit = 6): Promise<Photo[]> {
  // Returns the most recent 6 individual approved photos for the gallery strip
  const data = await client.fetch(
    `*[_type == "album"] | order(date desc) [0..2] {
      "photos": photos[0...$limit] { _key, image, alt, caption, credit, consentConfirmed }
    }`,
    { limit: limit - 1 },
    { next: { tags: ["album"] } }
  );
  // Flatten photos from multiple albums
  const all: unknown[] = (data ?? []).flatMap((a: { photos?: unknown[] }) => a.photos ?? []);
  return z.array(PhotoSchema).parse(all.slice(0, limit));
}

export async function getAllAlbums(): Promise<AlbumCard[]> {
  const data = await client.fetch(
    `*[_type == "album"] | order(date desc) {
      _id, title, slug, date, place, coverImage,
      "photoCount": count(photos)
    }`,
    {},
    { next: { tags: ["album"] } }
  );
  return z.array(AlbumCardSchema).parse(data ?? []);
}

export async function getAlbumBySlug(slug: string): Promise<Album | null> {
  const data = await client.fetch(
    `*[_type == "album" && slug.current == $slug][0] {
      _id, title, slug, date, place, coverImage, photos
    }`,
    { slug },
    { next: { tags: [`album:${slug}`] } }
  );
  if (!data) return null;
  const result = AlbumSchema.safeParse(data);
  if (!result.success) {
    console.warn(`[getAlbumBySlug] Validation failed for slug "${slug}":`, result.error.flatten());
    return null;
  }
  return result.data;
}

// ── Vision Priorities ─────────────────────────────────────────────────────

export const VisionPrioritySchema = z.object({
  _id: z.string(),
  title: z.string(),
  description: z.string(),
  initiative: z.object({ title: z.string(), slug: SlugSchema }).optional(),
  order: z.number().optional(),
});

export type VisionPriority = z.infer<typeof VisionPrioritySchema>;

export async function getVisionPriorities(): Promise<VisionPriority[]> {
  const data = await client.fetch(
    `*[_type == "visionPriority"] | order(order asc) {
      _id, title, description, initiative->{ title, slug }, order
    }`,
    {},
    { next: { tags: ["visionPriority"] } }
  );
  return z.array(VisionPrioritySchema).parse(data ?? []);
}

// ── Page (CMS-managed static pages: about, vision, etc.) ──────────────────

export const PageSchema = z.object({
  _id: z.string(),
  slug: SlugSchema,
  title: z.string(),
  intro: z.string().optional(),
  body: z.array(z.unknown()).optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().max(160).optional(),
  seoImage: SanityImageSchema.optional(),
  status: z.enum(["draft", "inReview", "published"]).optional(),
});

export type SanityPage = z.infer<typeof PageSchema>;

export async function getPageBySlug(slug: string): Promise<SanityPage | null> {
  const data = await client.fetch(
    `*[_type == "page" && slug.current == $slug && status == "published"][0] {
      _id, slug, title, intro, body, seoTitle, seoDescription, seoImage, status
    }`,
    { slug },
    { next: { tags: [`page:${slug}`] } }
  );
  if (!data) return null;
  const result = PageSchema.safeParse(data);
  if (!result.success) {
    console.warn(`[getPageBySlug] Validation failed for slug "${slug}":`, result.error.flatten());
    return null;
  }
  return result.data;
}
