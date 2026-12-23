/**
 * Breadcrumbs component (docs/06: "Inner pages; emits BreadcrumbList
 * JSON-LD").
 *
 * Emits structured data only — docs/03 specifies no visible breadcrumb row for
 * inner pages, so there is deliberately no rendered markup here (AGENTS rule 5
 * forbids hiding content, and there is none to hide).
 *
 * Usage on inner pages:
 *   <Breadcrumbs path="/about" name="About" />
 *   <Breadcrumbs path={`/news/${slug}`} name={post.title} />
 *
 * Not used on the home page (a one-crumb trail is meaningless), on
 * /achievements (noindex) or on /studio (admin).
 */
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { breadcrumbTrail } from "@/lib/seo/routes";
import JsonLd from "./JsonLd";

interface Props {
  /** Site-relative path of the current page, e.g. `/news/my-post`. */
  path: string;
  /** Display name of the current page — a client-confirmed title. */
  name: string;
}

export default function Breadcrumbs({ path, name }: Props) {
  return <JsonLd data={breadcrumbJsonLd(breadcrumbTrail(path, name))} />;
}
