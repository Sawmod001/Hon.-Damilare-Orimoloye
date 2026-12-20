import { defineType, defineField } from "sanity";

/**
 * quote — a short attributed quote.
 * Source and approval are required fields.
 * Never invent quotes (AGENTS.md rule 1).
 */
export default defineType({
  name: "quote",
  title: "Quote",
  type: "document",
  fields: [
    defineField({ name: "text", title: "Quote text", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: "source", title: "Source (outlet, date)", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "sourceUrl", title: "Source URL", type: "url" }),
    defineField({
      name: "permissionConfirmed",
      title: "Permission to use confirmed",
      type: "boolean",
      initialValue: false,
      description: "Set to true only when client confirms permission to publish.",
    }),
  ],
  preview: {
    select: { title: "text", permission: "permissionConfirmed" },
    prepare: ({ title, permission }: { title: string; permission: boolean }) => ({
      title: title?.substring(0, 60),
      subtitle: permission ? "Permission confirmed" : "AWAITING PERMISSION",
    }),
  },
});
