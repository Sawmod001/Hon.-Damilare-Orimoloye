/**
 * Sanity client — server-side only (read-only token, never exposed to browser).
 * Uses next-sanity's createClient which respects Next.js 16 caching semantics.
 */

import { createClient } from "next-sanity";
import { z } from "zod";

// ── Env validation ──────────────────────────────────────────────────────────
const envSchema = z.object({
  NEXT_PUBLIC_SANITY_PROJECT_ID: z.string().min(1),
  NEXT_PUBLIC_SANITY_DATASET: z.string().min(1),
  NEXT_PUBLIC_SANITY_API_VERSION: z.string().min(1),
});

const env = envSchema.parse({
  NEXT_PUBLIC_SANITY_PROJECT_ID:
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "todo0001",
  NEXT_PUBLIC_SANITY_DATASET:
    process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  NEXT_PUBLIC_SANITY_API_VERSION:
    process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-12-21",
});

export const sanityConfig = {
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: env.NEXT_PUBLIC_SANITY_API_VERSION,
  useCdn: true, // CDN for published content; disabled in preview mode
} as const;

/** Default client — CDN, published content, no token (safe for browser too) */
export const client = createClient(sanityConfig);

/** Server-only client — bypasses CDN, uses read token for draft preview */
export function getPreviewClient() {
  const token = process.env.SANITY_API_PREVIEW_TOKEN;
  if (!token) {
    throw new Error(
      "SANITY_API_PREVIEW_TOKEN is not set. Cannot create preview client."
    );
  }
  return createClient({
    ...sanityConfig,
    useCdn: false,
    token,
    perspective: "previewDrafts",
  });
}
