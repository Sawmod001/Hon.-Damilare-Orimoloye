/**
 * Home page — /
 * Server Component. Fetches all data at build/revalidate time.
 * Section order is fixed (docs/02):
 *   1. Hero
 *   2. Roles
 *   3. About preview
 *   4. Vision strip (priorities, once approved)
 *   5. Highlights
 *   6. Featured initiatives (3)
 *   7. Next event
 *   8. Latest news (3)
 *   9. Gallery strip (6)
 *   10. Get involved band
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
} from "@/lib/sanity/queries";

import HeroSection from "@/components/sections/HeroSection";
import RolesSection from "@/components/sections/RolesSection";
import AboutPreviewSection from "@/components/sections/AboutPreviewSection";
import VisionStripSection from "@/components/sections/VisionStripSection";
import HighlightsSection from "@/components/sections/HighlightsSection";
import InitiativesSection from "@/components/sections/InitiativesSection";
import NextEventSection from "@/components/sections/NextEventSection";
import LatestNewsSection from "@/components/sections/LatestNewsSection";
import GalleryStripSection from "@/components/sections/GalleryStripSection";
import GetInvolvedBand from "@/components/sections/GetInvolvedBand";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Hon. Damilare Orimoloye: youth leader and sports advocate in Lagos. Keep Fit Lagos, youth programmes, news and events.",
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

  return (
    <>
      <HeroSection youthFormUrl={youthFormUrl} />
      <RolesSection roles={siteSettings?.roles ?? []} />
      <AboutPreviewSection />
      <VisionStripSection priorities={visionPriorities} />
      <HighlightsSection highlights={highlights} />
      <InitiativesSection initiatives={initiatives} />
      <NextEventSection event={upcomingEvents[0] ?? null} />
      <LatestNewsSection posts={latestPosts} />
      <GalleryStripSection photos={galleryPhotos} />
      <GetInvolvedBand youthFormUrl={youthFormUrl} />
    </>
  );
}
