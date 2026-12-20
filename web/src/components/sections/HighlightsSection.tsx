/**
 * HighlightsSection — dated, sourced items from docs/18 highlights ledger.
 * Each item requires a source and date (enforced in CMS schema).
 * Empty state: section hidden if no highlights exist yet.
 */

import type { Highlight } from "@/lib/sanity/queries";
import styles from "./HighlightsSection.module.css";

interface HighlightsSectionProps {
  highlights: Highlight[];
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  });
}

export default function HighlightsSection({ highlights }: HighlightsSectionProps) {
  if (highlights.length === 0) return null;

  return (
    <section className={`section ${styles.section}`} aria-labelledby="highlights-heading">
      <div className="container">
        <p className="eyebrow">Highlights</p>
        <h2 id="highlights-heading" className={styles.heading}>
          Recent work
        </h2>
        <ul role="list" className={styles.list}>
          {highlights.map((h) => (
            <li key={h._id} className={styles.item}>
              <time
                className={styles.date}
                dateTime={h.date}
                aria-label={`Date: ${formatDate(h.date)}`}
              >
                {formatDate(h.date)}
              </time>
              <div className={styles.content}>
                <p className={styles.description}>{h.description}</p>
                {h.sourceUrl ? (
                  <a
                    href={h.sourceUrl}
                    className={styles.source}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source: {h.source}{" "}
                    <span className="visually-hidden">(opens in a new tab)</span>
                  </a>
                ) : (
                  <span className={styles.source}>Source: {h.source}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
