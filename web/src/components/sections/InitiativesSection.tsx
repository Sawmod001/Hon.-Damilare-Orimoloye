/**
 * InitiativesSection — 3 featured initiative cards (docs/02).
 * Empty state: shown if no featured initiatives in CMS yet.
 */

import Link from "next/link";
import type { InitiativeCard } from "@/lib/sanity/queries";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./InitiativesSection.module.css";

interface InitiativesSectionProps {
  initiatives: InitiativeCard[];
}

function InitiativeCardComponent({ initiative }: { initiative: InitiativeCard }) {
  return (
    <article className={styles.card}>
      <Link
        href={`/initiatives/${initiative.slug.current}`}
        className={styles.cardLink}
        aria-label={`Initiative: ${initiative.title}`}
      >
        <div className={styles.cardImage}>
          {/* TODO: replace with next/image from Sanity CDN when photos supplied */}
          <PhotoPlaceholder
            label={`Initiative photo: ${initiative.title}`}
            aspectRatio="4 / 3"
          />
        </div>
        <div className={styles.cardBody}>
          {initiative.category && (
            <p className={`eyebrow ${styles.cardCategory}`}>{initiative.category}</p>
          )}
          <h3 className={styles.cardTitle}>{initiative.title}</h3>
          <p className={styles.cardSummary}>{initiative.summary}</p>
          <span className={styles.cardCta} aria-hidden="true">
            Learn more →
          </span>
        </div>
      </Link>
    </article>
  );
}

export default function InitiativesSection({ initiatives }: InitiativesSectionProps) {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="initiatives-heading">
      <div className="container">
        <Reveal className={styles.header}>
          <div>
            <p className="eyebrow">Initiatives</p>
            <h2 id="initiatives-heading" className={styles.heading}>
              Current programmes
            </h2>
          </div>
          <Link href="/initiatives" className={styles.allLink}>
            All initiatives →
          </Link>
        </Reveal>

        {initiatives.length === 0 ? (
          <Reveal>
            <p className="muted">No featured initiatives yet. Check back soon.</p>
          </Reveal>
        ) : (
          <RevealGroup as="ul" role="list" className={styles.grid}>
            {initiatives.map((initiative) => (
              <Reveal as="li" key={initiative._id} y={28}>
                <InitiativeCardComponent initiative={initiative} />
              </Reveal>
            ))}
          </RevealGroup>
        )}
      </div>
    </section>
  );
}
