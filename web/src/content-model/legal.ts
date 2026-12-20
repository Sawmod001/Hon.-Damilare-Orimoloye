import { defineType, defineField } from "sanity";

/**
 * legal — privacy / terms / cookies pages.
 * Content must be drafted by a qualified Nigerian lawyer.
 * Render with TODO(legal) placeholder until real text is in the CMS.
 */
export default defineType({
  name: "legal",
  title: "Legal page",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "body", title: "Body (lawyer-approved text)", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "lastReviewedAt", title: "Last reviewed (legal review date)", type: "date" }),
    defineField({
      name: "approvedByLawyer",
      title: "Approved by qualified lawyer",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "title", approved: "approvedByLawyer" },
    prepare: ({ title, approved }: { title: string; approved: boolean }) => ({
      title,
      subtitle: approved ? "Lawyer-approved" : "TODO(legal) — not yet approved",
    }),
  },
});
