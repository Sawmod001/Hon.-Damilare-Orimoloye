/**
 * InTheNewsSection — A24 §2.8 "In the news" (press links out, max 9).
 * Cards are outlet · date · headline · "Read the story". No excerpts
 * (docs/12). Headlines are quoted exactly as published.
 *
 * Data source: data/sources-addendum.csv (S1, S3, S4, S6, S7, S8, S17, S21).
 * Keep this list in sync with that file; it is the only source of truth.
 */

import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./InTheNewsSection.module.css";

interface PressItem {
  id: string;
  outlet: string;
  date: string;      // display, "28 December 2025"
  dateTime: string;  // machine readable
  headline: string;
  url: string;
}

const PRESS: PressItem[] = [
  {
    id: "S17",
    outlet: "Eko Hot News",
    date: "28 December 2025",
    dateTime: "2025-12-28",
    headline: "Lagos Hosts 2025 Sports Fiesta to Promote Grassroots Sports Gender Balance",
    url: "https://ekohotnews.com/lagos-hosts-2025-sports-fiesta-to-promote-grassroots-sports-gender-balance/",
  },
  {
    id: "S7",
    outlet: "Sports247",
    date: "2 May 2025",
    dateTime: "2025-05-02",
    headline:
      "Flag Football Makes National Sports Festival Debut - Lagos Governor's Aide Applauds Milestone",
    url: "https://www.sports247.ng/flag-football-makes-national-sports-festival-debut-lagos-governors-aide-applauds-milestone",
  },
  {
    id: "S6",
    outlet: "Sports247",
    date: "7 April 2025",
    dateTime: "2025-04-07",
    headline:
      "This Is More Than a Sport, It's a Movement: Gov. Sanwo-Olu's SSA on Sports hails Showtime Flag Football",
    url: "https://www.sports247.ng/this-is-more-than-a-sport-its-a-movement-gov-sanwo-olus-ssa-on-sports-honourable-damilare-orimoloye-hails-showtime-flag-football",
  },
  {
    id: "S1",
    outlet: "ThisDay",
    date: "4 January 2025",
    dateTime: "2025-01-04",
    headline:
      "Participants Applaud 'Keep Fit Lagos' as Convener Marks One-Year Anniversary",
    url: "https://www.thisdaylive.com/index.php/2025/01/04/participants-applaud-keep-fit-lagos-as-convener-marks-one-year-anniversary/",
  },
  {
    id: "S4",
    outlet: "AfricaSport",
    date: "27 December 2024",
    dateTime: "2024-12-27",
    headline: "Mobolaji Johnson Arena Set to Host Keep Fit Lagos Fiesta",
    url: "https://www.africasport.net/article/athletics/mobolaji-johnson-arena-set-to-host-keep-fit-lagos-fiesta",
  },
  {
    id: "S3",
    outlet: "Sports247",
    date: "20 November 2024",
    dateTime: "2024-11-20",
    headline: "Lagos Come Together For Health Fitness At November's Keep Fit Lagos",
    url: "https://www.sports247.ng/lagos-come-together-for-health-fitness-at-novembers-keep-fit-lagos/",
  },
  {
    id: "S8",
    outlet: "Sports247",
    date: "20 July 2024",
    dateTime: "2024-07-20",
    headline: "Orimoloye Visits Newly Promoted NPFL Team Ikorodu City",
    url: "https://www.sports247.ng/orimoloye-visits-newly-promoted-npfl-team-ikorodu-city/",
  },
  {
    id: "S21",
    outlet: "Lagos Metropolitan",
    date: "30 December 2023",
    dateTime: "2023-12-30",
    headline: "Lagos State Government pledges solid backing for local football clubs",
    url: "https://lagosmetropolitan.com/2023/12/30/lagos-state-government-pledges-solid-backing-for-local-football-clubs/",
  },
];

export default function InTheNewsSection() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="in-the-news-heading">
      <div className="container">
        <Reveal className={styles.header}>
          <div>
            <p className="eyebrow">Press</p>
            <h2 id="in-the-news-heading" className={styles.heading}>
              In the news
            </h2>
            <p className={styles.intro}>Read what the press has reported.</p>
          </div>
        </Reveal>

        <RevealGroup as="ul" role="list" className={styles.list} stagger={0.06}>
          {PRESS.map((item) => (
            <Reveal as="li" key={item.id} className={styles.item} y={16}>
              <div className={styles.meta}>
                <span className={styles.outlet}>{item.outlet}</span>
                <span className={styles.sep} aria-hidden="true">
                  ·
                </span>
                <time className={styles.date} dateTime={item.dateTime}>
                  {item.date}
                </time>
              </div>
              <h3 className={styles.headline}>{item.headline}</h3>
              <a
                href={item.url}
                className={styles.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the story
                <span className="visually-hidden">
                  {" "}
                  (opens in a new tab, {item.outlet}, {item.id})
                </span>
              </a>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
