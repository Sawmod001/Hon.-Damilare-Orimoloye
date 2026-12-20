import { defineType, defineField } from "sanity";

/** "In the news" link — no article text copying (copyright) */
export default defineType({
  name: "inTheNewsItem",
  title: "News mention",
  type: "object",
  fields: [
    defineField({ name: "outlet", title: "Outlet name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "title", title: "Article headline", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "url", title: "URL", type: "url", validation: (rule) => rule.required() }),
    defineField({ name: "date", title: "Article date", type: "date" }),
  ],
  preview: {
    select: { title: "outlet", subtitle: "title" },
  },
});
