/**
 * AboutPreviewSection — ~70 word about preview (docs/22, DRAFT)
 * Renders the draft copy from docs/22 with a TODO placeholder for the
 * client-supplied background sentence.
 */

import Link from "next/link";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import styles from "./AboutPreviewSection.module.css";

export default function AboutPreviewSection() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="about-preview-heading">
      <div className="container">
        <div className={styles.inner}>
          {/* Text */}
          <div className={styles.text}>
            <p className="eyebrow">About</p>
            <h2 id="about-preview-heading" className={styles.heading}>
              Damilare Orimoloye
            </h2>
            {/* DRAFT copy from docs/22 — awaiting client approval */}
            <p className={styles.body}>
              Damilare Orimoloye is a Lagos youth leader and sports advocate. He convenes Keep Fit
              Lagos, a free monthly fitness programme at Mobolaji Johnson Arena that began in
              December 2023, and has backed the growth of flag football and local football clubs.{" "}
              <TodoPlaceholder
                type="content"
                label="One sentence on background and education, from client"
                inline
              />
            </p>
            <Link href="/about" className={styles.link}>
              Read full biography →
            </Link>
          </div>

          {/* Headshot placeholder */}
          <figure className={styles.image} aria-label="Photo of Damilare Orimoloye">
            <PhotoPlaceholder
              label="Headshot or portrait (from client, see docs/21)"
              aspectRatio="4 / 5"
            />
            <figcaption className="caption">
              <TodoPlaceholder type="content" label="Caption: PLACE · EVENT · MONTH YEAR" inline />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
