/**
 * Renders structured data as a native `<script type="application/ld+json">`
 * block (node_modules/next/dist/docs/app/guides/json-ld.md).
 *
 * Not `next/script`: JSON-LD is data, not executable code, so a plain script
 * tag is the correct element. The payload is escaped by `serializeJsonLd`.
 *
 * Server-only: JSON-LD must be in the server-rendered HTML (docs/09), never
 * injected after hydration.
 *
 * One entity per block: a top-level JSON array would still be valid JSON-LD,
 * but every consumer (and our own tests) addresses blocks by `@type`.
 */
import { serializeJsonLd } from "@/lib/seo/jsonld";

export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
