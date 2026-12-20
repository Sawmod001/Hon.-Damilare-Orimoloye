import { defineType, defineField } from "sanity";

/** Initiative — programme page */
export default defineType({
  name: "initiative",
  title: "Initiative",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({
      name: "summary",
      title: "One-sentence summary (≤160 chars)",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["Sports Development", "Youth Empowerment", "Community Engagement", "Health"] },
    }),
    defineField({ name: "featured", title: "Featured on home page", type: "boolean", initialValue: false }),
    defineField({ name: "coverImage", title: "Cover image", type: "photoObject" }),
    defineField({ name: "body", title: "Body", type: "array", of: [{ type: "block" }, { type: "image", options: { hotspot: true } }] }),
    defineField({
      name: "highlights",
      title: "What has been done (dated, sourced)",
      type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "date", title: "Date", type: "date", validation: (rule: { required: () => unknown }) => rule.required() },
          { name: "description", title: "Description", type: "text", rows: 2, validation: (rule: { required: () => unknown }) => rule.required() },
          { name: "source", title: "Source (outlet + date)", type: "string", validation: (rule: { required: () => unknown }) => rule.required() },
          { name: "sourceUrl", title: "Source URL", type: "url" },
        ],
      }],
    }),
    defineField({ name: "rsvpUrl", title: "RSVP / how to join URL", type: "url" }),
    defineField({
      name: "inTheNews",
      title: "In the news (links only — do not copy article text)",
      type: "array",
      of: [{ type: "inTheNewsItem" }],
    }),
    defineField({ name: "seoTitle", title: "SEO title", type: "string", validation: (rule) => rule.max(60) }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 2, validation: (rule) => rule.max(155) }),
  ],
  preview: {
    select: { title: "title", featured: "featured", media: "coverImage.image" },
    prepare: ({ title, featured }: { title: string; featured: boolean }) => ({
      title,
      subtitle: featured ? "Featured" : "",
    }),
  },
});
