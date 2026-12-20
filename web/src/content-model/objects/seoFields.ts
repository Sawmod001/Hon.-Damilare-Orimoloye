import { defineType, defineField } from "sanity";

export default defineType({
  name: "seoFields",
  title: "SEO fields",
  type: "object",
  fields: [
    defineField({ name: "seoTitle", title: "SEO title (50–60 chars)", type: "string", validation: (rule) => rule.max(60) }),
    defineField({ name: "seoDescription", title: "Meta description (≤155 chars)", type: "text", rows: 2, validation: (rule) => rule.max(155) }),
    defineField({ name: "seoImage", title: "OG image (1200×630)", type: "image", options: { hotspot: true } }),
  ],
});
