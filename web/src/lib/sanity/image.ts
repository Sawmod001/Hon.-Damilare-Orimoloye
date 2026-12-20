/**
 * Sanity image URL builder.
 * Wraps @sanity/image-url to build CDN URLs with transforms.
 */

import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { sanityConfig } from "./client";

const builder = imageUrlBuilder(sanityConfig);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
