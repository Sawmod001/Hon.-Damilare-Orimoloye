import { defineType, defineField } from "sanity";

/** Album — gallery collection with captioned photos */
export default defineType({
  name: "album",
  title: "Gallery album",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Album title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({ name: "date", title: "Date of event", type: "date", validation: (rule) => rule.required() }),
    defineField({ name: "place", title: "Place (shown in caption)", type: "string" }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "photoObject",
    }),
    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      of: [{
        type: "object",
        name: "albumPhoto",
        fields: [
          {
            name: "image",
            title: "Image",
            type: "image",
            options: { hotspot: true },
            validation: (rule: { required: () => unknown }) => rule.required(),
          },
          {
            name: "alt",
            title: "Alt text — describe what is shown",
            type: "string",
            validation: (rule: { required: () => unknown; max: (n: number) => unknown }) =>
              rule.required().max(200),
          },
          {
            name: "caption",
            title: "Caption — PLACE · EVENT · MONTH YEAR",
            type: "string",
            description: "Example: MOBOLAJI JOHNSON ARENA · KEEP FIT LAGOS · DECEMBER 2023",
            validation: (rule: { required: () => unknown }) => rule.required(),
          },
          {
            name: "credit",
            title: "Photo credit (photographer name or outlet)",
            type: "string",
          },
          {
            name: "consentConfirmed",
            title: "Consent confirmed for identifiable people",
            type: "boolean",
            initialValue: false,
            validation: (rule: { required: () => unknown }) => rule.required(),
          },
        ],
        preview: {
          select: { title: "caption", media: "image" },
        },
      }],
    }),
  ],
  preview: {
    select: { title: "title", date: "date", media: "coverImage.image" },
    prepare: ({ title, date }: { title: string; date: string }) => ({
      title,
      subtitle: date,
    }),
  },
});
