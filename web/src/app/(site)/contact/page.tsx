import type { Metadata } from "next";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact & press",
  description:
    "Contact the office of Hon. Damilare Orimoloye. Press kit and media enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="section">
      <div className="container">
        <header className={styles.header}>
          <p className="eyebrow">Contact</p>
          <h1 className={styles.heading}>Contact &amp; press</h1>
        </header>

        <div className={styles.grid}>
          <section aria-labelledby="office-contact">
            <h2 id="office-contact" className={styles.sectionTitle}>Office</h2>
            <dl className={styles.details}>
              <dt>Email</dt>
              <dd><TodoPlaceholder type="content" label="Office email address" inline /></dd>
              <dt>Phone</dt>
              <dd><TodoPlaceholder type="content" label="Office phone number" inline /></dd>
              <dt>Address</dt>
              <dd><TodoPlaceholder type="content" label="Office address" inline /></dd>
            </dl>
          </section>

          <section aria-labelledby="press-contact" id="press-kit">
            <h2 id="press-contact" className={styles.sectionTitle}>Press &amp; media</h2>
            <p>For media enquiries, interview requests and event coverage:</p>
            <dl className={styles.details}>
              <dt>Media email</dt>
              <dd><TodoPlaceholder type="content" label="Press/media contact email" inline /></dd>
            </dl>
            <p className={styles.pressKit}>
              <strong>Press kit:</strong>{" "}
              <TodoPlaceholder type="content" label="Downloadable press kit — short bio, long bio, approved headshots, logo usage. See docs/02." inline />
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
