import { defineType, defineField } from "sanity";

/**
 * photoObject — reusable image with required alt + caption.
 * Used as the cover image type across all document types.
 * Alt and caption are required fields; caption must follow the
 * PLACE · EVENT · MONTH YEAR convention (docs/08).
 */
export default defineType({
  name: "photoObject",
  title: "Photo",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Image file",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Alt text — describe what is shown",
      type: "string",
      validation: (rule) => rule.required().max(200),
      description: "Example: 'Hon. Damilare Orimoloye speaking at a youth engagement meeting in Ojo LGA, December 2026'",
    }),
    defineField({
      name: "caption",
      title: "Caption — PLACE · EVENT · MONTH YEAR",
      type: "string",
      description: "Example: OJO LGA · YOUTH STAKEHOLDERS MEETING · DECEMBER 2026",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "credit",
      title: "Photo credit (photographer / outlet)",
      type: "string",
    }),
  ],
  preview: {
    select: { title: "caption", media: "image" },
  },
});
