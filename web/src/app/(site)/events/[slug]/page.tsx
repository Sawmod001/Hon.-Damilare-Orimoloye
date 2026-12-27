import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllEvents, getEventBySlug } from "@/lib/sanity/queries";
import { eventJsonLd } from "@/lib/seo/jsonld";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import JsonLd from "@/components/ui/JsonLd";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./page.module.css";

interface Props { params: Promise<{ slug: string }>; }

export async function generateStaticParams() {
  const events = await getAllEvents();
  if (events.length === 0 && process.env.ALLOW_TODO === "1") return [{ slug: "todo-placeholder" }];
  return events.map((e) => ({ slug: e.slug.current }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return {};
  return {
    title: event.seoTitle ?? event.title,
    description: event.seoDescription ?? event.summary,
    alternates: { canonical: `/events/${slug}` },
  };
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const isPast = new Date(event.startDate) < new Date();

  return (
    <article className="section">
      <Breadcrumbs path={`/events/${slug}`} name={event.title} />
      {/* docs/09 — Event; startDate normalised to ISO 8601 with +01:00
          (Africa/Lagos) by eventJsonLd. */}
      <JsonLd
        data={eventJsonLd({
          title: event.title,
          slug,
          startDate: event.startDate,
          endDate: event.endDate,
          venue: event.venue,
          address: event.address,
          summary: event.summary,
        })}
      />
      <div className="container">
        <Reveal as="header" className={styles.header}>
          <p className="eyebrow">{isPast ? "Past event" : "Upcoming event"}</p>
          <h1 className={styles.heading}>{event.title}</h1>
          <time dateTime={event.startDate} className={styles.date}>
            {new Date(event.startDate).toLocaleDateString("en-NG", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "Africa/Lagos",
            })}
            {" · "}
            {new Date(event.startDate).toLocaleTimeString("en-NG", {
              hour: "numeric",
              minute: "2-digit",
              timeZone: "Africa/Lagos",
              timeZoneName: "short",
            })}
          </time>
          {event.venue && <p className={styles.venue}>{event.venue}</p>}
        </Reveal>

        <Reveal className={styles.coverImage}>
          <PhotoPlaceholder label={`Event: ${event.title}`} aspectRatio="16 / 9" />
        </Reveal>

        {event.summary && (
          <Reveal as="p" className={styles.summary}>
            {event.summary}
          </Reveal>
        )}

        {!isPast && event.rsvpUrl && (
          <Reveal className={styles.rsvp}>
            <a
              href={event.rsvpUrl}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              RSVP on Google Forms
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </Reveal>
        )}
      </div>
    </article>
  );
}
