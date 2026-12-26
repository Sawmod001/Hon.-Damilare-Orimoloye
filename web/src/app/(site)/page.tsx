/**
 * Home page — /
 * Server Component. Fetches all data at build/revalidate time.
 * Section order follows A24 §2 (docs/A24-content-bible.md):
 *   2.1  Hero (A25 layout)
 *   2.2  Method strip
 *   2.3  Meet Damilare (about preview)
 *   2.4  Roles
 *   2.5  Flagship: Keep Fit Lagos
 *   --   Featured initiatives (not in A24 — kept, reported as a conflict)
 *   2.6  Highlights
 *   2.7  Vision strip
 *   --   Next event (not in A24 — kept, reported as a conflict)
 *   2.8  In the news
 *   2.9  From the office
 *   2.10 Photo strip (hidden until ≥6 real photos)
 *   2.11 Get involved band
 */

import type { Metadata } from "next";
import {
  getSiteSettings,
  getFeaturedInitiatives,
  getUpcomingEvents,
  getLatestPosts,
  getAlbumStrip,
  getHighlights,
  getVisionPriorities,
  type PostCard,
} from "@/lib/sanity/queries";
import { FALLBACK_POSTS } from "@/lib/news-fallback";
import { urlFor } from "@/lib/sanity/image";
import { personJsonLd, websiteJsonLd } from "@/lib/seo/jsonld";

import JsonLd from "@/components/ui/JsonLd";
import ScrollReveal from "@/components/ui/ScrollReveal";
import HeroSection from "@/components/sections/HeroSection";
import MethodStripSection from "@/components/sections/MethodStripSection";
import AboutPreviewSection from "@/components/sections/AboutPreviewSection";
import RolesSection from "@/components/sections/RolesSection";
import FlagshipSection from "@/components/sections/FlagshipSection";
import InitiativesSection from "@/components/sections/InitiativesSection";
import HighlightsSection from "@/components/sections/HighlightsSection";
import VisionStripSection from "@/components/sections/VisionStripSection";
import NextEventSection from "@/components/sections/NextEventSection";
import InTheNewsSection from "@/components/sections/InTheNewsSection";
import LatestNewsSection from "@/components/sections/LatestNewsSection";
import GalleryStripSection from "@/components/sections/GalleryStripSection";
import GetInvolvedBand from "@/components/sections/GetInvolvedBand";

/** Bundled interim portrait (A26) — replaced by CMS siteSettings.heroImage. */
const FALLBACK_HERO_IMAGE = "/images/client-supplied/pic-2-studio.jpg";

export const metadata: Metadata = {
  // A24 §11 Home — absolute so the "%s · Damilare Orimoloye" template
  // does not append to it.
  title: {
    absolute: "Damilare Orimoloye | Lagos Youth Leader and Sports Advocate",
  },
  description:
    "Free fitness, grassroots sport and youth engagement in Lagos with Damilare Orimoloye. Join Keep Fit Lagos and get involved.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  // Parallel data fetches — empty arrays/null returned on CMS miss
  const [
    siteSettings,
    initiatives,
    upcomingEvents,
    latestPosts,
    galleryPhotos,
    highlights,
    visionPriorities,
  ] = await Promise.all([
    getSiteSettings(),
    getFeaturedInitiatives(3),
    getUpcomingEvents(1),
    getLatestPosts(3),
    getAlbumStrip(6),
    getHighlights(5),
    getVisionPriorities(),
  ]);

  const youthFormUrl =
    siteSettings?.youthFormUrl ?? process.env.NEXT_PUBLIC_FORM_YOUTH_URL ?? undefined;

  // "From the office": CMS posts win; the sourced press fallback fills the
  // section while the CMS has none (src/lib/news-fallback.ts).
  const officePosts: PostCard[] =
    latestPosts.length > 0
      ? latestPosts
      : FALLBACK_POSTS.slice(0, 3).map((post) => ({
          _id: `fallback:${post.slug}`,
          title: post.title,
          slug: { current: post.slug },
          publishedAt: post.publishedAt,
          category: post.category,
          summary: post.summary,
        }));

  // Hero image: CMS siteSettings.heroImage when the client uploads the
  // original (A26 swap path), else the bundled interim portrait.
  const heroImageSrc =
    siteSettings?.heroImage != null
      ? (urlFor(siteSettings.heroImage)
          .width(1600)
          .format("webp")
          .quality(80)
          .url() ?? FALLBACK_HERO_IMAGE)
      : FALLBACK_HERO_IMAGE;

  return (
    <>
      {/* docs/09 — WebSite + Person, one block per entity so each @type is
          directly addressable. No PotentialAction: the site has no search. */}
      <JsonLd data={websiteJsonLd()} />
      <JsonLd data={personJsonLd()} />
      {/* One-shot section fade-up on first view (docs/07) */}
      <ScrollReveal />
      <HeroSection
        heroImageSrc={heroImageSrc}
        heroImageStatus={siteSettings?.heroImageStatus}
      />
      <MethodStripSection />
      <AboutPreviewSection />
      <RolesSection roles={siteSettings?.roles ?? []} />
      <FlagshipSection />
      <InitiativesSection initiatives={initiatives} />
      <HighlightsSection highlights={highlights} />
      <VisionStripSection priorities={visionPriorities} />
      <NextEventSection event={upcomingEvents[0] ?? null} />
      <InTheNewsSection />
      <LatestNewsSection posts={officePosts} />
      <GalleryStripSection photos={galleryPhotos} />
      <GetInvolvedBand youthFormUrl={youthFormUrl} />
    </>
  );
}
