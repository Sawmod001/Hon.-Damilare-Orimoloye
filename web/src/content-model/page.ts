import { defineType, defineField } from "sanity";

/** CMS-managed static page (About, Vision, Get involved, Contact) */
export default defineType({
  name: "page",
  title: "Page",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "intro", title: "Intro paragraph", type: "text", rows: 3 }),
    defineField({ name: "body", title: "Body", type: "array", of: [{ type: "block" }, { type: "image", options: { hotspot: true } }] }),
    defineField({ name: "seoTitle", title: "SEO title", type: "string", validation: (rule) => rule.max(60) }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 2, validation: (rule) => rule.max(155) }),
    defineField({ name: "seoImage", title: "SEO / OG image", type: "image", options: { hotspot: true } }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: { list: [{ value: "draft", title: "Draft" }, { value: "inReview", title: "In review" }, { value: "published", title: "Published" }], layout: "radio" },
      initialValue: "draft",
    }),
  ],
  preview: {
    select: { title: "title", status: "status" },
    prepare: ({ title, status }: { title: string; status: string }) => ({ title, subtitle: status }),
  },
});
