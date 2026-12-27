/**
 * HighlightsSection — A24 §2.6 "Highlights: What it looks like in practice".
 * CMS highlights win when present; otherwise the sourced A18 ledger renders
 * (five verified items + the 2025 Sports Fiesta line from A24 §2.6).
 * Every item carries a month/year and a source — AGENTS rule 12.
 * Source IDs map to data/sources-addendum.csv (S4, S5, S6, S7, S8, S15, S17).
 */

import type { Highlight } from "@/lib/sanity/queries";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./HighlightsSection.module.css";

interface HighlightsSectionProps {
  highlights: Highlight[];
}

interface DisplayItem {
  key: string;
  dateLabel: string;
  dateTime?: string | undefined;
  description: string;
  source: string;
  sourceUrl?: string | undefined;
}

// A18 ledger (verified and dated) + A24 §2.6 fiesta line. Newest first.
const FALLBACK_ITEMS: DisplayItem[] = [
  {
    key: "s15",
    dateLabel: "December 2026",
    description:
      "Led a Grassroots Youth Stakeholders Engagement Meeting in Ojo LGA, calling on youths to shun violence.",
    source: "Environment Africa Magazine / NAN",
  },
  {
    key: "s17",
    dateLabel: "December 2025",
    description: "Sports Fiesta at Rowe Park brings basketball and chess together.",
    source: "Eko Hot News",
    sourceUrl: "https://ekohotnews.com/lagos-hosts-2025-sports-fiesta-to-promote-grassroots-sports-gender-balance/",
  },
  {
    key: "s6s7",
    dateLabel: "April–May 2025",
    description:
      "Backed flag football at grassroots level and welcomed its inclusion as a demonstration sport at a National Sports Festival.",
    source: "Sports247",
    sourceUrl:
      "https://www.sports247.ng/flag-football-makes-national-sports-festival-debut-lagos-governors-aide-applauds-milestone",
  },
  {
    key: "s4",
    dateLabel: "December 2024",
    description:
      "Marked Keep Fit Lagos's first anniversary with a fiesta at Mobolaji Johnson Arena on 28 December 2024.",
    source: "AfricaSport",
    sourceUrl:
      "https://www.africasport.net/article/athletics/mobolaji-johnson-arena-set-to-host-keep-fit-lagos-fiesta",
  },
  {
    key: "s8",
    dateLabel: "July 2024",
    description:
      "Supported newly promoted NPFL club Ikorodu City with training equipment.",
    source: "Sports247",
    sourceUrl: "https://www.sports247.ng/orimoloye-visits-newly-promoted-npfl-team-ikorodu-city/",
  },
  {
    key: "s5",
    dateLabel: "December 2023",
    description:
      "Convened Keep Fit Lagos, a free monthly fitness programme at Mobolaji Johnson Arena.",
    source: "Pulse Nigeria (NAN)",
    sourceUrl:
      "https://www.pulse.ng/news/local/more-residents-troop-to-mobolaji-johnson-arena-for-keep-fit-lagos-exercise/bj06xw2",
  },
];

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  });
}

export default function HighlightsSection({ highlights }: HighlightsSectionProps) {
  const items: DisplayItem[] =
    highlights.length > 0
      ? highlights.map((h) => ({
          key: h._id,
          dateLabel: formatDate(h.date),
          dateTime: h.date,
          description: h.description,
          source: h.source,
          sourceUrl: h.sourceUrl,
        }))
      : FALLBACK_ITEMS;

  return (
    <section className={`section ${styles.section}`} aria-labelledby="highlights-heading">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Highlights</p>
          <h2 id="highlights-heading" className={styles.heading}>
            What it looks like in practice
          </h2>
        </Reveal>
        <RevealGroup as="ul" role="list" className={styles.list} stagger={0.07}>
          {items.map((h) => (
            <Reveal as="li" key={h.key} className={styles.item} y={16}>
              <time
                className={styles.date}
                dateTime={h.dateTime}
                aria-label={`Date: ${h.dateLabel}`}
              >
                {h.dateLabel}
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
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
