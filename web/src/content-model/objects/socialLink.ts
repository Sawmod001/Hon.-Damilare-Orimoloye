import { defineType, defineField } from "sanity";

export default defineType({
  name: "socialLink",
  title: "Social link",
  type: "object",
  fields: [
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: { list: ["X", "Instagram", "Facebook", "LinkedIn", "YouTube"] },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "Profile URL (verified official account only)",
      type: "url",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "platform", subtitle: "url" },
  },
});
