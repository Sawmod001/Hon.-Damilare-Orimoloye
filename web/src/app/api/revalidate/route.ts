/**
 * Webhook revalidation endpoint.
 * Called by Sanity when content is published.
 * Validates the shared secret and revalidates the relevant cache tag.
 *
 * Setup in Sanity: Manage → API → Webhooks → HTTP POST to /api/revalidate
 * Header: Authorization: Bearer <SANITY_WEBHOOK_SECRET>
 * Payload filter: * (all types) or specific types.
 */

import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const PayloadSchema = z.object({
  _type: z.string().optional(),
  slug: z.object({ current: z.string() }).optional(),
});

export async function POST(request: NextRequest) {
  const webhookSecret = process.env.SANITY_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: "Webhook secret not configured" }, { status: 500 });
  }

  // Validate the secret from Authorization header
  const authHeader = request.headers.get("authorization");
  const token = authHeader?.replace("Bearer ", "");
  if (token !== webhookSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const result = PayloadSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const { _type, slug } = result.data;

  // Revalidate by tag — matches the tags in queries.ts
  if (_type) {
    revalidateTag(_type, "max");
    if (slug?.current) {
      revalidateTag(`${_type}:${slug.current}`, "max");
    }
    // Always revalidate siteSettings since it affects every page
    revalidateTag("siteSettings", "max");
  } else {
    // Nuclear option: revalidate everything
    const allTags = ["post", "event", "initiative", "highlight", "album", "visionPriority", "siteSettings", "page"];
    for (const tag of allTags) {
      revalidateTag(tag, "max");
    }
  }

  return NextResponse.json({ revalidated: true, type: _type ?? "all" });
}
