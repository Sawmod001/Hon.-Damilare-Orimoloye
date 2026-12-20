import { defineType, defineField } from "sanity";

/** News/blog post */
export default defineType({
  name: "post",
  title: "News post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { value: "draft", title: "Draft" },
          { value: "inReview", title: "In review" },
          { value: "published", title: "Published" },
        ],
        layout: "radio",
      },
      initialValue: "draft",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Published date",
      type: "datetime",
      options: { dateFormat: "D MMMM YYYY", timeFormat: "HH:mm", timeStep: 15 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: ["Youth", "Sports", "Community", "Statements", "Media"],
      },
    }),
    defineField({
      name: "summary",
      title: "Summary (≤160 characters)",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "photoObject",
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [
        { type: "block" },
        { type: "image", options: { hotspot: true } },
      ],
    }),
    defineField({
      name: "relatedEvent",
      title: "Related event",
      type: "reference",
      to: [{ type: "event" }],
    }),
    defineField({
      name: "relatedInitiative",
      title: "Related initiative",
      type: "reference",
      to: [{ type: "initiative" }],
    }),
    defineField({ name: "seoTitle", title: "SEO title (50–60 chars)", type: "string", validation: (rule) => rule.max(60) }),
    defineField({ name: "seoDescription", title: "SEO description (≤155 chars)", type: "text", rows: 2, validation: (rule) => rule.max(155) }),
  ],
  preview: {
    select: { title: "title", status: "status", date: "publishedAt", media: "coverImage.image" },
    prepare: ({ title, status, date }: { title: string; status: string; date: string }) => ({
      title,
      subtitle: `${status ?? "draft"} · ${date ? new Date(date).toLocaleDateString("en-NG") : "no date"}`,
    }),
  },
});
