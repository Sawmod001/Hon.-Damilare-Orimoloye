/**
 * RegistrationIntro — reusable component for Youth and Volunteer pages.
 * Shows an external Google Form button when URL is set.
 * Shows a TODO(content) disabled button when URL is missing.
 * Always includes "opens in a new tab" text (accessibility rule).
 */

import Link from "next/link";
import TodoPlaceholder from "./TodoPlaceholder";
import styles from "./RegistrationIntro.module.css";

interface RegistrationIntroProps {
  heading: string;
  intro: React.ReactNode;
  formUrl: string | undefined;
  formButtonLabel: string;
  privacyNote?: React.ReactNode;
}

export default function RegistrationIntro({
  heading,
  intro,
  formUrl,
  formButtonLabel,
  privacyNote,
}: RegistrationIntroProps) {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.heading}>{heading}</h1>

      <div className={styles.intro}>{intro}</div>

      <div className={styles.action}>
        {formUrl ? (
          <a
            href={formUrl}
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            {formButtonLabel}{" "}
            <span className="visually-hidden">(opens in a new tab)</span>
          </a>
        ) : (
          <button className="btn" disabled aria-disabled="true">
            {/* A24 §10 microcopy for a form that is not wired yet */}
            Form opening soon{" "}
            <span className={styles.unavailable}>
              <TodoPlaceholder
                type="content"
                label="Google Form URL — supply via NEXT_PUBLIC_FORM_YOUTH_URL or NEXT_PUBLIC_FORM_VOLUNTEER_URL env var or CMS siteSettings"
                inline
              />
            </span>
          </button>
        )}
      </div>

      {privacyNote && <div className={styles.privacy}>{privacyNote}</div>}
    </div>
  );
}
