/**
 * Site-wide SEO constants (docs/09, HANDOFF Phase 5).
 *
 * Facts here are limited to what is client-confirmed:
 *   - Name spelling: "Damilare Orimoloye" (docs/09 name consistency).
 *   - jobTitle: only the verified role — the SSA Sports title is documented
 *     to 28 Dec 2025 only and must not appear until the client confirms it
 *     (docs/AGENTS-ADDENDUM.md item 2, HANDOFF known issue 10).
 *   - sameAs: empty until the client confirms official social accounts.
 *   - No birthDate, no address (docs/09; AGENTS rule 13).
 */

/** Canonical origin. Mirrors metadataBase in src/app/layout.tsx. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.damilareorimoloye.com";

export const SITE_NAME = "Damilare Orimoloye";

/** The one client-confirmed title (docs/AGENTS-ADDENDUM.md). */
export const PERSON_JOB_TITLE = "Youth Leader, APC Lagos State";

/** Bundled interim portrait (A26) — client-supplied, logged in data/image-licences-addendum.csv. */
export const PERSON_IMAGE_PATH = "/images/client-supplied/pic-2-studio.jpg";

/** Absolute URL for a site-relative path ("/about" → "https://…/about"). */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
