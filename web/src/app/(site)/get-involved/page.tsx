/**
 * Get Involved hub — explains the two ways to take part.
 * No dropdown submenu — this is the hub page (docs/02 decision).
 */

import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Register as a young person or volunteer with Hon. Damilare Orimoloye's programmes.",
  alternates: { canonical: "/get-involved" },
};

export default function GetInvolvedPage() {
  return (
    <div className="section">
      <div className="container">
        <header className={styles.header}>
          <p className="eyebrow">Participation</p>
          <h1 className={styles.heading}>Take part</h1>
          <p className={styles.intro}>
            There are two ways to get involved. Register your interest as a young person, or
            volunteer your time and skills. Both use a simple Google Form.
          </p>
        </header>

        <ul role="list" className={styles.cards}>
          <li>
            <article className={styles.card}>
              <div className={styles.cardIcon} aria-hidden="true">▶</div>
              <div className={styles.cardBody}>
                <h2 className={styles.cardTitle}>Youth registration</h2>
                <p className={styles.cardDesc}>
                  Register to take part in Keep Fit Lagos, sports programmes, and youth
                  engagement events across Lagos State.
                </p>
                <Link href="/get-involved/youth" className="btn">
                  Youth registration
                </Link>
              </div>
            </article>
          </li>
          <li>
            <article className={styles.card}>
              <div className={styles.cardIcon} aria-hidden="true">◈</div>
              <div className={styles.cardBody}>
                <h2 className={styles.cardTitle}>Volunteer</h2>
                <p className={styles.cardDesc}>
                  Offer your time and skills to support events, outreach and community
                  activations.
                </p>
                <Link href="/get-involved/volunteer" className="btn">
                  Volunteer
                </Link>
              </div>
            </article>
          </li>
        </ul>
      </div>
    </div>
  );
}
