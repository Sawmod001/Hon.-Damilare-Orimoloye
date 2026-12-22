import { defineType, defineField } from "sanity";

/**
 * siteSettings — singleton document.
 * Stores global data: site name, roles, social links, form URLs, default OG image.
 * One document; use id: 'siteSettings' in queries.
 */
export default defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Site name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "roles",
      title: "Current roles (confirmed by client)",
      type: "array",
      of: [{ type: "roleItem" }],
      description:
        "Only show roles the client has confirmed as current. See docs/14 item 23.",
    }),
    defineField({
      name: "socialLinks",
      title: "Social media links (verified accounts only)",
      type: "array",
      of: [{ type: "socialLink" }],
      description:
        "Leave empty until official handles are confirmed. See docs/14 item 6.",
    }),
    defineField({
      name: "contactEmail",
      title: "Office email (confirmed by client)",
      type: "string",
      description: "See docs/14 item 7.",
    }),
    defineField({
      name: "defaultOgImage",
      title: "Default Open Graph image (1200×630)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "heroImage",
      title: "Hero portrait (A26)",
      type: "image",
      options: { hotspot: true },
      description:
        "Swap path for the hero photo: upload the original (2400px+ on the " +
        "long side) and it replaces the bundled interim image in one step. " +
        "Production builds fail below 1200px wide (scripts/hero-image-check.mjs).",
    }),
    defineField({
      name: "heroImageStatus",
      title: "Hero image status",
      type: "string",
      options: {
        list: [
          { title: "Interim (low-res, INTERIM flag shows)", value: "interim" },
          { title: "Final (original supplied, flag hides)", value: "final" },
        ],
        layout: "radio",
      },
      initialValue: "interim",
      description: "A26: the INTERIM flag shows until this is set to final.",
    }),
    defineField({
      name: "youthFormUrl",
      title: "Youth registration Google Form URL",
      type: "url",
      description:
        "Leave blank to show a TODO placeholder. Also settable via NEXT_PUBLIC_FORM_YOUTH_URL env var.",
    }),
    defineField({
      name: "volunteerFormUrl",
      title: "Volunteer Google Form URL",
      type: "url",
    }),
    defineField({
      name: "eventFormUrl",
      title: "Default event RSVP Google Form URL",
      type: "url",
      description: "Individual events can override this in their own record.",
    }),
  ],
  preview: {
    select: { title: "siteName" },
  },
});
