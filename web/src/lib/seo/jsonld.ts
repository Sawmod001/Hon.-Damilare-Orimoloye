/**
 * JSON-LD builders — docs/09 §Schema, HANDOFF Phase 5.
 *
 * Pure functions so they can be unit-tested without rendering a page.
 * Every value comes from client-confirmed content or from the CMS; nothing
 * here invents titles, dates, social accounts, addresses or contact details.
 *
 * Google's Rich Results Test needs a public URL, so it cannot run in this
 * pack — `unit/seo.spec.ts` parses the built JSON instead and the launch
 * report records Rich Results Test as not verified.
 */

import {
  PERSON_IMAGE_PATH,
  PERSON_JOB_TITLE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "./site";

const CONTEXT = "https://schema.org";

/** Loose shape — the builders below are plain JSON-LD objects. */
export type JsonLd = Record<string, unknown>;

export interface BreadcrumbItem {
  /** Visible crumb name (client-confirmed copy only). */
  name: string;
  /** Site-relative path of the crumb target. */
  path: string;
}

/**
 * Serialise JSON-LD for a `<script type="application/ld+json">` block.
 *
 * `<` is replaced with its unicode escape so a CMS-supplied string can never
 * close the script tag early (node_modules/next/dist/docs/app/guides/json-ld.md).
 * The escape is inert: JSON parsers read `\u003c` back as `<`.
 */
export function serializeJsonLd(data: unknown): string {
  const json = JSON.stringify(data);
  // JSON.stringify returns undefined only for undefined/function input, which
  // the builders never produce; guard anyway so the script tag is never empty.
  return (json ?? "{}").replace(/</g, "\\u003c");
}

/**
 * Normalise a stored date to ISO 8601 with the Africa/Lagos offset (+01:00),
 * as docs/09 requires for `Event.startDate`.
 *
 * Nigeria observes no DST, so Lagos is UTC+01:00 all year. The *instant* is
 * never changed — only how it is written:
 *   - value already carries a zone (`Z` or ±HH:MM) → converted to Lagos time;
 *   - value is wall-clock with no zone → the field is documented as
 *     "Africa/Lagos", so the wall time is kept and +01:00 is attached.
 */
export function toLagosIso(value: string): string {
  if (!value) return value;

  const hasZone = /(Z|[+-]\d{2}:?\d{2})$/.test(value);
  if (!hasZone) {
    const withTime = value.includes("T") ? value : `${value}T00:00:00`;
    const candidate = `${withTime}+01:00`;
    // Only attach the offset if the result is a real date; never "repair"
    // unparseable input into something that looks like a date.
    return Number.isNaN(new Date(candidate).getTime()) ? value : candidate;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  // Shift the instant forward one hour, then read it as UTC: that is Lagos
  // wall-clock time. Dropping milliseconds keeps the string to whole seconds.
  const lagos = new Date(date.getTime() + 60 * 60 * 1000);
  return `${lagos.toISOString().slice(0, 19)}+01:00`;
}

/**
 * `Person` — docs/09 and HANDOFF Phase 5.
 * Used on home and /about.
 *
 * - jobTitle: only the client-confirmed title (docs/AGENTS-ADDENDUM item 2).
 * - sameAs: empty until the client confirms official accounts (docs/14 item 6).
 * - No birthDate, no address (docs/09; AGENTS rule 13).
 */
export function personJsonLd(): JsonLd {
  return {
    "@context": CONTEXT,
    "@type": "Person",
    name: SITE_NAME,
    url: absoluteUrl("/about"),
    image: absoluteUrl(PERSON_IMAGE_PATH),
    jobTitle: PERSON_JOB_TITLE,
    // Labelled directly from the confirmed title "Youth Leader, APC Lagos
    // State". No logo, no URL: party marks need written permission (AGENTS 11).
    affiliation: {
      "@type": "Organization",
      name: "APC Lagos State",
    },
    sameAs: [],
  };
}

/**
 * `WebSite` — home page. No PotentialAction: docs/09 forbids a sitelinks
 * search box unless real search exists (the site has none).
 */
export function websiteJsonLd(): JsonLd {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en-NG",
  };
}

export interface ArticleJsonLdInput {
  title: string;
  slug: string;
  publishedAt: string;
  /** CMS `_updatedAt` — omit when the CMS does not supply it. */
  updatedAt?: string | undefined;
  description?: string | undefined;
  category?: string | undefined;
  /** Absolute cover-image URL, only when a real cover exists in the CMS. */
  imageUrl?: string | undefined;
}

/**
 * `Article` on /news/[slug] — docs/09 ("Article / NewsArticle").
 *
 * `Article` rather than `NewsArticle`: this is a personal leadership site, not
 * a news publication, and NewsArticle's publisher/logo requirements cannot be
 * met without inventing an asset. `image` is omitted until a real cover
 * exists — the page currently ships placeholder covers (docs/14 item 3).
 */
export function articleJsonLd(input: ArticleJsonLdInput): JsonLd {
  const url = absoluteUrl(`/news/${input.slug}`);
  const about = absoluteUrl("/about");

  const article: JsonLd = {
    "@context": CONTEXT,
    "@type": "Article",
    headline: input.title,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: input.publishedAt,
    author: { "@type": "Person", name: SITE_NAME, url: about },
    publisher: { "@type": "Person", name: SITE_NAME, url: about },
    inLanguage: "en-NG",
  };

  if (input.updatedAt) article.dateModified = input.updatedAt;
  if (input.description) article.description = input.description;
  if (input.category) article.articleSection = input.category;
  if (input.imageUrl) article.image = input.imageUrl;

  return article;
}

export interface EventJsonLdInput {
  title: string;
  slug: string;
  startDate: string;
  endDate?: string | undefined;
  venue?: string | undefined;
  address?: string | undefined;
  summary?: string | undefined;
}

/**
 * `Event` on /events/[slug] — docs/09: name, startDate (ISO with +01:00),
 * location, eventStatus, url.
 *
 * `eventAttendanceMode` is deliberately absent: the CMS has no field saying
 * whether an event is online, offline or hybrid, and guessing would invent a
 * fact. `location` is emitted only when the event actually has a venue or
 * address.
 */
export function eventJsonLd(input: EventJsonLdInput): JsonLd {
  const url = absoluteUrl(`/events/${input.slug}`);
  const about = absoluteUrl("/about");

  const event: JsonLd = {
    "@context": CONTEXT,
    "@type": "Event",
    name: input.title,
    startDate: toLagosIso(input.startDate),
    eventStatus: "https://schema.org/EventScheduled",
    url,
    organizer: { "@type": "Person", name: SITE_NAME, url: about },
    inLanguage: "en-NG",
  };

  if (input.endDate) event.endDate = toLagosIso(input.endDate);
  if (input.summary) event.description = input.summary;

  if (input.venue || input.address) {
    const location: JsonLd = { "@type": "Place" };
    if (input.venue) location.name = input.venue;
    if (input.address) {
      location.address = {
        "@type": "PostalAddress",
        streetAddress: input.address,
      };
    }
    event.location = location;
  }

  return event;
}

/**
 * `BreadcrumbList` — docs/09 ("on inner pages").
 * Positions are 1-based and follow the crumb order given.
 */
export function breadcrumbJsonLd(items: BreadcrumbItem[]): JsonLd {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
