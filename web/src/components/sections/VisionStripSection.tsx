/**
 * VisionStripSection — A24 §2.7 "Vision strip: What we stand for".
 * CMS visionPriority wins when present; otherwise the three approved-draft
 * cards from A24 render so the section is not empty (client to approve —
 * docs/A18 options, DRAFT).
 */

import Link from "next/link";
import type { VisionPriority } from "@/lib/sanity/queries";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./VisionStripSection.module.css";

interface VisionStripSectionProps {
  priorities: VisionPriority[];
}

// A24 §2.7 — DRAFT for client approval
const FALLBACK_CARDS = [
  {
    title: "Healthy communities.",
    description: "Free, friendly ways to stay active and well.",
  },
  {
    title: "Sport for young people.",
    description: "A place to play, train and compete, from football to flag football.",
  },
  {
    title: "A voice for youth.",
    description: "Listening to young people and encouraging peaceful participation.",
  },
];

export default function VisionStripSection({ priorities }: VisionStripSectionProps) {
  const cards =
    priorities.length > 0
      ? priorities.map((p) => ({
          key: p._id,
          title: p.title,
          description: p.description,
          href: p.initiative ? `/initiatives/${p.initiative.slug.current}` : null,
        }))
      : FALLBACK_CARDS.map((c) => ({ key: c.title, ...c, href: null }));

  return (
    <section className={`section ${styles.section}`} aria-labelledby="vision-strip-heading">
      <div className="container">
        <Reveal className={styles.header}>
          <div>
            <p className="eyebrow">Vision</p>
            <h2 id="vision-strip-heading" className={styles.heading}>
              What we stand for
            </h2>
          </div>
          <Link href="/vision" className={styles.link}>
            Read the vision →
          </Link>
        </Reveal>

        <RevealGroup as="ul" role="list" className={styles.grid}>
          {cards.map((card) => (
            <Reveal as="li" key={card.key} className={styles.card} y={24}>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDesc}>{card.description}</p>
              {card.href && (
                <Link href={card.href} className={styles.cardLink}>
                  See initiative →
                </Link>
              )}
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
