/**
 * Sanity schema barrel — all types listed here.
 * Order matters for the Studio sidebar: documents first, then objects.
 */

import siteSettings from "./siteSettings";
import post from "./post";
import event from "./event";
import initiative from "./initiative";
import highlight from "./highlight";
import album from "./album";
import visionPriority from "./visionPriority";
import quote from "./quote";
import page from "./page";
import legal from "./legal";
// Shared object types
import photoObject from "./objects/photoObject";
import seoFields from "./objects/seoFields";
import inTheNewsItem from "./objects/inTheNewsItem";
import roleItem from "./objects/roleItem";
import socialLink from "./objects/socialLink";

export const schemaTypes = [
  // Documents
  siteSettings,
  post,
  event,
  initiative,
  highlight,
  album,
  visionPriority,
  quote,
  page,
  legal,
  // Reusable objects
  photoObject,
  seoFields,
  inTheNewsItem,
  roleItem,
  socialLink,
];
