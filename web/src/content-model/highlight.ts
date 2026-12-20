import { defineType, defineField } from "sanity";

/**
 * highlight — a dated, sourced achievement or milestone.
 * Per docs/18: source field is REQUIRED (every number needs a source).
 * Plans are not highlights.
 */
export default defineType({
  name: "highlight",
  title: "Highlight",
  type: "document",
  fields: [
    defineField({
      name: "date",
      title: "Date (use the event date, not the article date)",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description (plain, specific, dated)",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(300),
    }),
    defineField({
      name: "source",
      title: "Source (outlet, article title, date) — REQUIRED",
      type: "string",
      description: "Example: ThisDay, 4 January 2025. Plans are not highlights.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sourceUrl",
      title: "Source URL",
      type: "url",
    }),
    defineField({
      name: "initiative",
      title: "Related initiative",
      type: "reference",
      to: [{ type: "initiative" }],
    }),
  ],
  preview: {
    select: { title: "description", date: "date" },
    prepare: ({ title, date }: { title: string; date: string }) => ({
      title: title?.substring(0, 80),
      subtitle: date,
    }),
  },
});
