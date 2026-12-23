import type { Metadata } from "next";
import { getAllEvents } from "@/lib/sanity/queries";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming and past events with Hon. Damilare Orimoloye.",
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  const events = await getAllEvents();
  const now = new Date();
  const upcoming = events.filter((e) => new Date(e.startDate) >= now);
  const past = events.filter((e) => new Date(e.startDate) < now);

  function EventItem({ event }: { event: (typeof events)[0] }) {
    return (
      <article className={styles.card}>
        <div className={styles.dateBlock}>
          <span className={styles.dateDay}>
            {new Date(event.startDate).toLocaleDateString("en-NG", { day: "numeric", timeZone: "Africa/Lagos" })}
          </span>
          <span className={styles.dateMonth}>
            {new Date(event.startDate).toLocaleDateString("en-NG", { month: "short", year: "numeric", timeZone: "Africa/Lagos" })}
          </span>
        </div>
        <div className={styles.cardInfo}>
          <Link href={`/events/${event.slug.current}`} className={styles.cardTitle}>
            {event.title}
          </Link>
          {event.venue && <p className={styles.venue}>{event.venue}</p>}
          {event.summary && <p className={styles.summary}>{event.summary}</p>}
          <Link href={`/events/${event.slug.current}`} className={styles.detailsLink}>
            Details and RSVP
          </Link>
        </div>
      </article>
    );
  }

  return (
    <div className="section">
      <Breadcrumbs path="/events" name="Events" />
      <div className="container">
        <header className={styles.header}>
          <p className="eyebrow">Events</p>
          <h1 className={styles.heading}>Events</h1>
          <p className={styles.intro}>Join a session, a match or a meeting.</p>
        </header>

        <section aria-labelledby="upcoming-events-heading">
          <h2 id="upcoming-events-heading" className={styles.sectionTitle}>Upcoming</h2>
          {upcoming.length === 0 ? (
            <p className="muted">No upcoming events right now. See what happened before.</p>
          ) : (
            <ul role="list" className={styles.list}>
              {upcoming.map((e) => (
                <li key={e._id}><EventItem event={e} /></li>
              ))}
            </ul>
          )}
        </section>

        {past.length > 0 && (
          <section aria-labelledby="past-events-heading" className={styles.pastSection}>
            <h2 id="past-events-heading" className={styles.sectionTitle}>Past events</h2>
            <ul role="list" className={styles.list}>
              {past.map((e) => (
                <li key={e._id}><EventItem event={e} /></li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
