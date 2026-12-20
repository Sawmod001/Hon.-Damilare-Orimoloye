import { defineType, defineField } from "sanity";

/** Event — upcoming and past */
export default defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (rule) => rule.required() }),
    defineField({
      name: "startDate",
      title: "Start date & time (Africa/Lagos)",
      type: "datetime",
      options: { timeFormat: "HH:mm", timeStep: 15 },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "endDate", title: "End date & time (Africa/Lagos)", type: "datetime", options: { timeFormat: "HH:mm", timeStep: 15 } }),
    defineField({ name: "venue", title: "Venue name", type: "string" }),
    defineField({ name: "address", title: "Full address", type: "string" }),
    defineField({ name: "summary", title: "Summary (≤160 chars)", type: "text", rows: 2, validation: (rule) => rule.max(160) }),
    defineField({ name: "coverImage", title: "Cover image", type: "photoObject" }),
    defineField({ name: "body", title: "Body", type: "array", of: [{ type: "block" }] }),
    defineField({
      name: "rsvpUrl",
      title: "RSVP URL (Google Form)",
      type: "url",
      description: "Leave blank if no RSVP. Opens in a new tab on the event page.",
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: { list: [{ value: "upcoming", title: "Upcoming" }, { value: "past", title: "Past" }, { value: "cancelled", title: "Cancelled" }] },
      initialValue: "upcoming",
    }),
    defineField({ name: "seoTitle", title: "SEO title", type: "string", validation: (rule) => rule.max(60) }),
    defineField({ name: "seoDescription", title: "SEO description", type: "text", rows: 2, validation: (rule) => rule.max(155) }),
  ],
  preview: {
    select: { title: "title", date: "startDate", status: "status" },
    prepare: ({ title, date, status }: { title: string; date: string; status: string }) => ({
      title,
      subtitle: `${status ?? ""} · ${date ? new Date(date).toLocaleDateString("en-NG") : ""}`,
    }),
  },
});
