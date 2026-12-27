import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import JsonLd from "@/components/ui/JsonLd";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { personJsonLd } from "@/lib/seo/jsonld";
import styles from "./page.module.css";

/**
 * About page — A24 §3 (DRAFT, client to approve).
 * Facts only from data/sources-addendum.csv (S4–S8, S15–S17, S21, S22);
 * anything the client has not confirmed renders as a visible TODO.
 */

export const metadata: Metadata = {
  // A24 §11 — absolute so the layout template does not append the name twice.
  title: { absolute: "About Damilare Orimoloye | Sports Administrator, Lagos" },
  description: "The story, roles and leadership journey of Damilare Orimoloye.",
  alternates: { canonical: "/about" },
};

interface JourneyItem {
  key: string;
  date: string;
  text: string;
  sources: { id: string; href?: string }[];
  todo?: string;
}

// A24 §3 "Leadership journey" — every entry is dated and sourced.
const JOURNEY: JourneyItem[] = [
  {
    key: "kfl-start",
    date: "December 2023",
    text: "Keep Fit Lagos begins at Mobolaji Johnson Arena, Onikan.",
    sources: [{ id: "S5", href: "https://www.pulse.ng/news/local/more-residents-troop-to-mobolaji-johnson-arena-for-keep-fit-lagos-exercise/bj06xw2" }],
  },
  {
    key: "ssa",
    date: "December 2023",
    text: "Senior Special Assistant to the Lagos State Governor on Sports.",
    sources: [{ id: "S16" }],
    todo: "Confirm the SSA Sports appointment is still current",
  },
  {
    key: "clubs-pledge",
    date: "December 2023",
    text: "Pledges state support for Lagos football clubs.",
    sources: [{ id: "S21", href: "https://lagosmetropolitan.com/2023/12/30/lagos-state-government-pledges-solid-backing-for-local-football-clubs/" }],
  },
  {
    key: "ikorodu",
    date: "July 2024",
    text: "Visits newly promoted NPFL club Ikorodu City with training equipment.",
    sources: [{ id: "S8", href: "https://www.sports247.ng/orimoloye-visits-newly-promoted-npfl-team-ikorodu-city/" }],
  },
  {
    key: "kfl-one",
    date: "December 2024",
    text: "Keep Fit Lagos marks its first anniversary with a fiesta on 28 December 2024.",
    sources: [{ id: "S4", href: "https://www.africasport.net/article/athletics/mobolaji-johnson-arena-set-to-host-keep-fit-lagos-fiesta" }],
  },
  {
    key: "flag-football",
    date: "April–May 2025",
    text: "Backs flag football and welcomes its debut as a demonstration sport at the 22nd National Sports Festival.",
    sources: [
      { id: "S6", href: "https://www.sports247.ng/this-is-more-than-a-sport-its-a-movement-gov-sanwo-olus-ssa-on-sports-honourable-damilare-orimoloye-hails-showtime-flag-football" },
      { id: "S7", href: "https://www.sports247.ng/flag-football-makes-national-sports-festival-debut-lagos-governors-aide-applauds-milestone" },
    ],
  },
  {
    key: "fiesta",
    date: "December 2025",
    text: "Sports Fiesta at Rowe Park, Yaba brings basketball and chess together.",
    sources: [{ id: "S17", href: "https://ekohotnews.com/lagos-hosts-2025-sports-fiesta-to-promote-grassroots-sports-gender-balance/" }],
  },
  {
    key: "apc-youth",
    date: "[date]",
    text: "Youth Leader, APC Lagos State.",
    sources: [{ id: "S9", href: "https://nannews.ng/support-24/" }],
    todo: "Date the youth leader role began",
  },
  {
    key: "ojo",
    date: "December 2026",
    text: "Leads a grassroots youth stakeholders engagement meeting in Ojo LGA, urging youths to shun violence.",
    sources: [{ id: "S15" }],
    todo: "Client to agree this line is published",
  },
];

export default function AboutPage() {
  return (
    <article className="section">
      <Breadcrumbs path="/about" name="About" />
      {/* docs/09 — Person on /about. sameAs stays empty until the client
          confirms official accounts (docs/14 item 6). */}
      <JsonLd data={personJsonLd()} />
      <div className="container">
        <Reveal as="header" className={styles.header}>
          <p className="eyebrow">About</p>
          <h1>Meet Damilare Orimoloye</h1>
          <p className={styles.intro}>
            Damilare Orimoloye is a Lagos youth leader, sports administrator
            and project manager. His work begins with a simple idea: sport
            brings people together, and good planning keeps them coming back.
          </p>
          <p className={styles.credentials}>
            <span className={styles.credential}>MBA</span>
            <span className={styles.credential}>PMP</span>
            <span className={styles.credential}>
              MSc Industrial and Organisational Psychology
            </span>
            <span className={styles.credential}>MITD</span>
            <TodoPlaceholder
              type="content"
              label="Client to confirm the credentials line before it reads as fact"
              inline
            />
          </p>
        </Reveal>

        <section aria-labelledby="story-heading" className={styles.block}>
          <Reveal>
            <h2 id="story-heading" className={styles.sectionTitle}>
              His story
            </h2>

            <h3 className={styles.subTitle}>Background</h3>
            <TodoPlaceholder
              type="content"
              label="Hometown and upbringing, from client (A24 §3)"
            />

            <h3 className={styles.subTitle}>Education</h3>
            <p>
              He holds an MBA, an MSc in Industrial and Organisational
              Psychology and the Project Management Professional (PMP)
              certification{" "}
              <TodoPlaceholder
                type="content"
                label="Institutions and years of study, from client"
                inline
              />
              .
            </p>

            <h3 className={styles.subTitle}>What shaped his approach</h3>
            <p className={styles.draft}>
              Industrial and organisational psychology looks at why people work
              well together. Project management turns plans into dates and
              results. Add sport, and you have the mix behind Keep Fit Lagos.{" "}
              <TodoPlaceholder
                type="content"
                label="DRAFT line for client to confirm or delete (A24 §3)"
                inline
              />
            </p>
          </Reveal>
        </section>

        <section aria-labelledby="journey-heading" className={styles.block}>
          <h2 id="journey-heading" className={styles.sectionTitle}>
            Leadership journey
          </h2>
          <RevealGroup as="ol" className={styles.timeline}>
            {JOURNEY.map((item) => (
              <Reveal as="li" key={item.key} className={styles.item}>
                <span className={styles.date}>{item.date}</span>
                <div className={styles.entry}>
                  <p className={styles.text}>
                    {item.text}
                    {item.todo && (
                      <>
                        {" "}
                        <TodoPlaceholder
                          type="content"
                          label={item.todo}
                          inline
                        />
                      </>
                    )}
                  </p>
                  <p className={styles.sources}>
                    Source{item.sources.length > 1 ? "s" : ""}:{" "}
                    {item.sources.map((s, i) => (
                      <span key={s.id}>
                        {i > 0 && ", "}
                        {s.href ? (
                          <a
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {s.id}
                            <span className="visually-hidden">
                              {" "}
                              (opens in a new tab)
                            </span>
                          </a>
                        ) : (
                          s.id
                        )}
                      </span>
                    ))}
                  </p>
                </div>
              </Reveal>
            ))}
          </RevealGroup>
        </section>

        <section aria-labelledby="recognitions-heading" className={styles.block}>
          <h2 id="recognitions-heading" className={styles.sectionTitle}>
            Recognitions
          </h2>
          <TodoPlaceholder
            type="content"
            label="Awards and certificates, from client (A24 §3)"
          />
        </section>

        <Reveal className={styles.cta}>
          <p className={styles.ctaText}>Want to work with him? Contact the office.</p>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="btn">
              Contact the office
            </Link>
            <span>
              <TodoPlaceholder
                type="tech"
                label="Press kit file (short bio, long bio, approved photos)"
                inline
              />
            </span>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
