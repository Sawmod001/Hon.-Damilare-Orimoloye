import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./page.module.css";

/**
 * Contact and press — A24 §8 (DRAFT, client to approve).
 * No contact detail exists in the sources, so every field is a visible TODO
 * (AGENTS rule 1: never invent phone, email or address).
 */

export const metadata: Metadata = {
  // A24 §11 — absolute so the layout template does not append the name twice.
  title: { absolute: "Contact and Press | Damilare Orimoloye" },
  description:
    "Reach the office of Damilare Orimoloye for partnerships and media requests.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="section">
      <Breadcrumbs path="/contact" name="Contact" />
      <div className="container">
        <Reveal as="header" className={styles.header}>
          <p className="eyebrow">Contact</p>
          <h1 className={styles.heading}>Contact the office</h1>
          <p className={styles.intro}>
            For partnerships, invitations and media requests, please reach the
            office.
          </p>
        </Reveal>

        <Reveal className={styles.grid}>
          <section aria-labelledby="office-contact">
            <h2 id="office-contact" className={styles.sectionTitle}>Office</h2>
            <dl className={styles.details}>
              <dt>Email</dt>
              <dd><TodoPlaceholder type="content" label="Office email address" inline /></dd>
              <dt>Phone</dt>
              <dd><TodoPlaceholder type="content" label="Office phone number" inline /></dd>
              <dt>Address</dt>
              <dd><TodoPlaceholder type="content" label="Office address" inline /></dd>
              <dt>Social</dt>
              <dd><TodoPlaceholder type="content" label="Approved social handles" inline /></dd>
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
              <TodoPlaceholder
                type="content"
                label="Press kit — short bio, long bio, approved photos, correct title and spelling (A24 §8)"
                inline
              />
            </p>
          </section>
        </Reveal>

        <section aria-labelledby="short-bio" className={styles.bio}>
          <Reveal>
            <h2 id="short-bio" className={styles.sectionTitle}>Short bio</h2>
            <p className={styles.bioText}>
              Damilare Orimoloye is a Lagos youth leader, sports administrator and
              project manager. Since December 2023 he has convened Keep Fit Lagos,
              a free monthly fitness programme, and has backed flag football and
              Lagos football clubs.{" "}
              <TodoPlaceholder
                type="content"
                label="Confirmed titles and credentials to finish the 50-word bio (A24 §8)"
                inline
              />
            </p>
            <p className={styles.bioNote}>
              DRAFT — for client approval (A24 §8).
            </p>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
