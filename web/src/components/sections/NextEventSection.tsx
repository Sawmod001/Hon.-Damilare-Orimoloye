/**
 * NextEventSection — shows the next upcoming event (or empty state).
 * RSVP button links to the event's Google Form URL or env default.
 * "Opens in a new tab" text is explicit (accessibility).
 */

import Link from "next/link";
import type { EventCard } from "@/lib/sanity/queries";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./NextEventSection.module.css";

interface NextEventSectionProps {
  event: EventCard | null;
}

function formatEventDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-NG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  });
}

function formatEventTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-NG", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
    timeZoneName: "short",
  });
}

export default function NextEventSection({ event }: NextEventSectionProps) {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="next-event-heading">
      <div className="container">
        <div className={styles.inner}>
          <Reveal className={styles.label}>
            <p className="eyebrow">Next event</p>
          </Reveal>

          {event ? (
            <Reveal className={styles.eventCard} y={28}>
              {/* Date block */}
              <div className={styles.dateBlock} aria-label={`Date: ${formatEventDate(event.startDate)}`}>
                <span className={styles.dateDay}>
                  {new Date(event.startDate).toLocaleDateString("en-NG", {
                    day: "numeric",
                    timeZone: "Africa/Lagos",
                  })}
                </span>
                <span className={styles.dateMonth}>
                  {new Date(event.startDate).toLocaleDateString("en-NG", {
                    month: "short",
                    year: "numeric",
                    timeZone: "Africa/Lagos",
                  })}
                </span>
              </div>

              <div className={styles.eventInfo}>
                <h2 id="next-event-heading" className={styles.eventTitle}>
                  <Link href={`/events/${event.slug.current}`} className={styles.eventLink}>
                    {event.title}
                  </Link>
                </h2>
                {event.venue && (
                  <p className={styles.venue}>{event.venue}</p>
                )}
                <time className={styles.time} dateTime={event.startDate}>
                  {formatEventDate(event.startDate)}, {formatEventTime(event.startDate)}
                </time>
                {event.summary && <p className={styles.summary}>{event.summary}</p>}
              </div>

              <div className={styles.actions}>
                <Link href={`/events/${event.slug.current}`} className="btn btn--secondary">
                  Event details
                </Link>
                {event.rsvpUrl ? (
                  <a
                    href={event.rsvpUrl}
                    className="btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    RSVP{" "}
                    <span className="visually-hidden">(opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={`/events/${event.slug.current}`} className="btn">
                    RSVP
                  </Link>
                )}
              </div>
            </Reveal>
          ) : (
            <Reveal
              className={styles.emptyState}
              aria-labelledby="next-event-heading"
              y={28}
            >
              <h2 id="next-event-heading" className={styles.emptyHeading}>
                No upcoming events right now
              </h2>
              <p className={styles.emptyBody}>
                See what happened before.
              </p>
              <Link href="/events" className="btn btn--secondary">
                See all events
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
