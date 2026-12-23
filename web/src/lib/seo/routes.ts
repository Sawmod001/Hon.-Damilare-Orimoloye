/**
 * Known routes and their breadcrumb labels (docs/06 Breadcrumbs,
 * docs/09 §Schema). Labels mirror the nav labels in SiteHeader and the
 * page `<title>`s so a crumb never says something the page does not.
 */

import type { BreadcrumbItem } from "./jsonld";

/** Path → crumb label. Includes prefixes so nested trails resolve. */
export const ROUTE_LABELS: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/vision": "Vision",
  "/initiatives": "Initiatives",
  "/news": "News",
  "/events": "Events",
  "/gallery": "Gallery",
  "/get-involved": "Get involved",
  "/get-involved/youth": "Youth registration",
  "/get-involved/volunteer": "Volunteer",
  "/contact": "Contact",
  "/terms": "Terms of use",
  "/privacy": "Privacy notice",
  "/cookies": "Cookie notice",
  "/achievements": "Achievements",
};

/**
 * Build the crumb trail for an inner page.
 *
 * Always starts at Home, then one crumb per *known* ancestor path, then the
 * current page (whose name the caller supplies — a CMS title such as a post
 * headline cannot be derived from the URL).
 *
 * `/news/my-post` → Home · News · My post
 * `/about`        → Home · About
 */
export function breadcrumbTrail(path: string, currentName: string): BreadcrumbItem[] {
  const segments = path.split("/").filter(Boolean);
  const trail: BreadcrumbItem[] = [
    { name: ROUTE_LABELS["/"] ?? "Home", path: "/" },
  ];

  let prefix = "";
  for (const segment of segments.slice(0, -1)) {
    prefix += `/${segment}`;
    const label = ROUTE_LABELS[prefix];
    if (label) trail.push({ name: label, path: prefix });
  }

  trail.push({ name: currentName, path });
  return trail;
}
