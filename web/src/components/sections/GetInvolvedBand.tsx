/**
 * GetInvolvedBand — ink background, accent button, privacy line.
 * Primary CTA of the site. Opens Google Form in new tab when URL is set.
 * Shows TODO placeholder button when URL is not yet configured.
 */

import Link from "next/link";
import styles from "./GetInvolvedBand.module.css";

interface GetInvolvedBandProps {
  youthFormUrl?: string | undefined;
}

export default function GetInvolvedBand({ youthFormUrl }: GetInvolvedBandProps) {
  return (
    <section className={`section ${styles.band}`} aria-labelledby="get-involved-band-heading">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.text}>
            <p className={`eyebrow ${styles.eyebrow}`}>Get involved</p>
            <h2 id="get-involved-band-heading" className={styles.heading}>
              Take part
            </h2>
            <p className={styles.body}>
              Register your interest as a young person, or volunteer your time and skills.
            </p>
          </div>

          <div className={styles.actions}>
            {youthFormUrl ? (
              <a
                href={youthFormUrl}
                className="btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Register on Google Forms{" "}
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            ) : (
              <Link href="/get-involved" className="btn">
                How to get involved
              </Link>
            )}
            <Link href="/get-involved/volunteer" className={`btn btn--secondary ${styles.secondaryBtn}`}>
              Volunteer
            </Link>
          </div>

          <p className={styles.privacy}>
            Your information goes directly to Hon. Orimoloye&apos;s office via Google Forms and is
            not stored on this site.{" "}
            <Link href="/privacy" className={styles.privacyLink}>
              Privacy notice
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
