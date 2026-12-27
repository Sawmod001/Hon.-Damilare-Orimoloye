/**
 * Get Involved hub — A24 §7: "Two ways in."
 * No dropdown submenu — this is the hub page (docs/02 decision).
 */

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  // A24 §11 — absolute so the layout template does not append the name twice.
  title: { absolute: "Get Involved | Register or Volunteer in Lagos" },
  description:
    "Register your interest or volunteer for free fitness, sports and youth events in Lagos.",
  alternates: { canonical: "/get-involved" },
};

const WAYS = [
  {
    key: "youth",
    title: "Register as a young person",
    body: "Hear about sessions, sports and youth events.",
    href: "/get-involved/youth",
    cta: "Register as a young person",
  },
  {
    key: "volunteer",
    title: "Volunteer",
    body: "Help run sessions, events and outreach.",
    href: "/get-involved/volunteer",
    cta: "Volunteer",
  },
];

export default function GetInvolvedPage() {
  return (
    <div className="section">
      <Breadcrumbs path="/get-involved" name="Get involved" />
      <div className="container">
        <Reveal as="header" className={styles.header}>
          <p className="eyebrow">Participation</p>
          <h1 className={styles.heading}>Take part</h1>
          <p className={styles.intro}>
            Two ways in. Register as a young person, or give your time and
            skills.
          </p>
        </Reveal>

        <RevealGroup as="ul" role="list" className={styles.cards}>
          {WAYS.map((way) => (
            <Reveal as="li" key={way.key}>
              <article className={styles.card}>
                <div className={styles.cardBody}>
                  <h2 className={styles.cardTitle}>{way.title}</h2>
                  <p className={styles.cardDesc}>{way.body}</p>
                  <Link href={way.href} className="btn">
                    {way.cta}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </div>
  );
}
