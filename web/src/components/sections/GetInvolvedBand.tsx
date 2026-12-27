/**
 * GetInvolvedBand — A24 §2.11 "Be part of it": ink background, accent
 * button, A24 privacy line. Primary CTA of the site. Opens Google Form in
 * new tab when URL is set; TODO button when the URL is not configured.
 */

import Link from "next/link";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./GetInvolvedBand.module.css";

interface GetInvolvedBandProps {
  youthFormUrl?: string | undefined;
}

export default function GetInvolvedBand({ youthFormUrl }: GetInvolvedBandProps) {
  return (
    <section className={`section ${styles.band}`} aria-labelledby="get-involved-band-heading">
      <div className="container">
        <RevealGroup className={styles.inner} stagger={0.12}>
          <Reveal className={styles.text}>
            <p className={`eyebrow ${styles.eyebrow}`}>Get involved</p>
            <h2 id="get-involved-band-heading" className={styles.heading}>
              Be part of it
            </h2>
            <p className={styles.body}>
              Join a session, play a sport, lend your skills or just stay in
              the loop. There is a place for you.
            </p>
          </Reveal>

          <Reveal className={styles.actions}>
            {youthFormUrl ? (
              <a
                href={youthFormUrl}
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Register as a young person{" "}
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            ) : (
              <Link href="/get-involved/youth" className="btn">
                Register as a young person
              </Link>
            )}
            <Link href="/get-involved/volunteer" className={`btn btn--secondary ${styles.secondaryBtn}`}>
              Volunteer
            </Link>
          </Reveal>

          <Reveal as="p" className={styles.privacy}>
            We only ask for what we need.{" "}
            <Link href="/privacy" className={styles.privacyLink}>
              Privacy notice
            </Link>
          </Reveal>
        </RevealGroup>
      </div>
    </section>
  );
}
