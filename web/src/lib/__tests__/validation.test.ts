/**
 * Unit tests for Zod schema validation of CMS data.
 * Tests the happy path and the missing-required-field path.
 */

import { describe, it, expect } from "vitest";
import {
  PostCardSchema,
  EventCardSchema,
  InitiativeCardSchema,
  HighlightSchema,
  AlbumCardSchema,
} from "../sanity/queries";

// ── PostCard ─────────────────────────────────────────────────────────────────
describe("PostCardSchema", () => {
  it("accepts a valid post card", () => {
    const result = PostCardSchema.safeParse({
      _id: "123",
      title: "Test post",
      slug: { current: "test-post" },
      publishedAt: "2026-12-08T10:00:00Z",
      category: "Youth",
      summary: "A short summary.",
    });
    expect(result.success).toBe(true);
  });

  it("rejects when title is missing", () => {
    const result = PostCardSchema.safeParse({
      _id: "123",
      slug: { current: "test-post" },
      publishedAt: "2026-12-08T10:00:00Z",
    });
    expect(result.success).toBe(false);
  });

  it("rejects when summary exceeds 160 chars", () => {
    const result = PostCardSchema.safeParse({
      _id: "123",
      title: "Test",
      slug: { current: "test" },
      publishedAt: "2026-12-08T10:00:00Z",
      summary: "x".repeat(161),
    });
    expect(result.success).toBe(false);
  });
});

// ── EventCard ─────────────────────────────────────────────────────────────────
describe("EventCardSchema", () => {
  it("accepts a valid event card", () => {
    const result = EventCardSchema.safeParse({
      _id: "evt1",
      title: "Keep Fit Lagos",
      slug: { current: "keep-fit-lagos-jan-2027" },
      startDate: "2027-01-15T07:00:00+01:00",
    });
    expect(result.success).toBe(true);
  });

  it("rejects when startDate is missing", () => {
    const result = EventCardSchema.safeParse({
      _id: "evt1",
      title: "Test",
      slug: { current: "test" },
    });
    expect(result.success).toBe(false);
  });
});

// ── InitiativeCard ─────────────────────────────────────────────────────────────
describe("InitiativeCardSchema", () => {
  it("accepts a valid initiative card", () => {
    const result = InitiativeCardSchema.safeParse({
      _id: "init1",
      title: "Keep Fit Lagos",
      slug: { current: "keep-fit-lagos" },
      summary: "A free monthly fitness programme.",
    });
    expect(result.success).toBe(true);
  });

  it("rejects when summary is missing", () => {
    const result = InitiativeCardSchema.safeParse({
      _id: "init1",
      title: "Keep Fit Lagos",
      slug: { current: "keep-fit-lagos" },
    });
    expect(result.success).toBe(false);
  });
});

// ── Highlight ─────────────────────────────────────────────────────────────────
describe("HighlightSchema", () => {
  it("accepts a valid highlight", () => {
    const result = HighlightSchema.safeParse({
      _id: "h1",
      date: "2023-12-11",
      description: "First Keep Fit Lagos at Mobolaji Johnson Arena.",
      source: "NAN / Pulse, 13 January 2024",
    });
    expect(result.success).toBe(true);
  });

  it("rejects when source is missing (enforces docs/18 figures policy)", () => {
    const result = HighlightSchema.safeParse({
      _id: "h1",
      date: "2023-12-11",
      description: "Some highlight without a source.",
    });
    expect(result.success).toBe(false);
  });
});

// ── AlbumCard ─────────────────────────────────────────────────────────────────
describe("AlbumCardSchema", () => {
  it("accepts a valid album card", () => {
    const result = AlbumCardSchema.safeParse({
      _id: "album1",
      title: "Keep Fit Lagos December 2023",
      slug: { current: "keep-fit-lagos-december-2023" },
      date: "2023-12-11",
    });
    expect(result.success).toBe(true);
  });

  it("accepts missing optional fields", () => {
    const result = AlbumCardSchema.safeParse({
      _id: "album1",
      title: "Test",
      slug: { current: "test" },
      date: "2023-12-11",
    });
    expect(result.success).toBe(true);
  });
});
