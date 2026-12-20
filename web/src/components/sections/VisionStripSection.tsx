/**
 * VisionStripSection — 3–4 priority tiles (from CMS visionPriority).
 * Shows empty state if no priorities approved yet.
 * Labels per docs/18 proposed options (all TODO(content) until approved).
 */

import Link from "next/link";
import type { VisionPriority } from "@/lib/sanity/queries";
import styles from "./VisionStripSection.module.css";

interface VisionStripSectionProps {
  priorities: VisionPriority[];
}

export default function VisionStripSection({ priorities }: VisionStripSectionProps) {
  if (priorities.length === 0) {
    // Empty state — not an error, just no approved priorities yet
    return null;
  }

  return (
    <section className={`section ${styles.section}`} aria-labelledby="vision-strip-heading">
      <div className="container">
        <div className={styles.header}>
          <p className="eyebrow">Vision</p>
          <h2 id="vision-strip-heading" className={styles.heading}>
            What drives the work
          </h2>
          <Link href="/vision" className={styles.link}>
            Full vision & mission →
          </Link>
        </div>

        <ul role="list" className={styles.grid}>
          {priorities.map((p) => (
            <li key={p._id} className={styles.card}>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardDesc}>{p.description}</p>
              {p.initiative && (
                <Link
                  href={`/initiatives/${p.initiative.slug.current}`}
                  className={styles.cardLink}
                >
                  See initiative →
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
