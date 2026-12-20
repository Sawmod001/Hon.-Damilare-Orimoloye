import { defineType, defineField } from "sanity";

export default defineType({
  name: "roleItem",
  title: "Role",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Role title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "organisation", title: "Organisation", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "period", title: "Period (e.g. 'Since 2026')", type: "string" }),
  ],
  preview: {
    select: { title: "title", subtitle: "organisation" },
  },
});
