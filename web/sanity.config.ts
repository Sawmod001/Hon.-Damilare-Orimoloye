/**
 * Sanity Studio configuration.
 * Located at the web/ root so it can be co-located with the Next.js app.
 * Studio runs at /studio (see src/app/studio/[[...tool]]/page.tsx).
 */

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./src/content-model/schema";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export default defineConfig({
  name: "orimoloye-site",
  title: "Damilare Orimoloye — CMS",

  projectId,
  dataset,

  plugins: [
    structureTool(),
    // Vision: query runner, only in development
    ...(process.env.NODE_ENV === "development" ? [visionTool()] : []),
  ],

  schema: {
    types: schemaTypes,
  },
});
