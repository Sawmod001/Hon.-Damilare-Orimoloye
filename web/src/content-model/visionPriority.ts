import { defineType, defineField } from "sanity";

/**
 * visionPriority — one of 3–4 priorities on the Vision & Mission page.
 * All draft until client approves (docs/18).
 */
export default defineType({
  name: "visionPriority",
  title: "Vision priority",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title (short label)", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "One-sentence description", type: "text", rows: 2, validation: (rule) => rule.required().max(200) }),
    defineField({ name: "initiative", title: "Related initiative", type: "reference", to: [{ type: "initiative" }] }),
    defineField({ name: "order", title: "Display order", type: "number", initialValue: 0 }),
    defineField({
      name: "approved",
      title: "Approved by client",
      type: "boolean",
      initialValue: false,
      description: "Do not set to true until the client has approved this priority in writing.",
    }),
  ],
  preview: {
    select: { title: "title", order: "order", approved: "approved" },
    prepare: ({ title, order, approved }: { title: string; order: number; approved: boolean }) => ({
      title,
      subtitle: `Order ${order} · ${approved ? "Approved" : "DRAFT – not approved"}`,
    }),
  },
});
