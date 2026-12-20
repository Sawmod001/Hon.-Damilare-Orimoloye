/**
 * Sanity Studio embedded at /studio.
 * Accessible only to authenticated CMS users.
 * This route is NOT in the (site) route group — it has no site header/footer.
 * noindex via robots.txt (staging) and by not being linked from the site.
 */

"use client";

import { NextStudio } from "next-sanity/studio";
import studioConfig from "../../../../sanity.config";

export default function StudioPage() {
  return <NextStudio config={studioConfig} />;
}
