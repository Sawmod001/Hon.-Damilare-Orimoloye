import type { Metadata } from "next";
import { getAllInitiatives } from "@/lib/sanity/queries";
import { FALLBACK_INITIATIVES } from "@/lib/initiative-fallback";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./page.module.css";

/**
 * Initiatives index — A24 §5 (DRAFT, client to approve).
 * CMS cards win when documents exist; otherwise the four A24 §5 fallback
 * cards render (Keep Fit Lagos · Flag football · Sports Fiesta · Supporting
 * local football). "Youth stakeholder engagement" is on hold until approved
 * (A24 §5), so it is not shown.
 */

export const metadata: Metadata = {
  // A24 §11 — absolute so the layout template does not append the name twice.
  title: { absolute: "Initiatives | Damilare Orimoloye" },
  description:
    "Keep Fit Lagos, flag football and sport programmes for young people in Lagos.",
  alternates: { canonical: "/initiatives" },
};

export default async function InitiativesPage() {
  const initiatives = await getAllInitiatives();
  const useFallback = initiatives.length === 0;

  return (
    <div className="section">
      <Breadcrumbs path="/initiatives" name="Initiatives" />
      <div className="container">
        <Reveal as="header" className={styles.header}>
          <p className="eyebrow">Programmes</p>
          <h1 className={styles.heading}>What we are doing</h1>
          <p className={styles.intro}>
            Programmes that get young people moving, playing and taking part.
          </p>
        </Reveal>

        {useFallback ? (
          <RevealGroup as="ul" role="list" className={styles.grid}>
            {FALLBACK_INITIATIVES.map((initiative) => (
              <Reveal as="li" key={initiative.slug}>
                <article className={styles.card}>
                  <Link
                    href={`/initiatives/${initiative.slug}`}
                    className={styles.cardLink}
                  >
                    <PhotoPlaceholder
                      label={`Initiative: ${initiative.title}`}
                      aspectRatio="4 / 3"
                    />
                    <div className={styles.cardBody}>
                      <p className={`eyebrow ${styles.category}`}>
                        {initiative.category}
                      </p>
                      <h2 className={styles.cardTitle}>{initiative.title}</h2>
                      <p className={styles.cardSummary}>{initiative.summary}</p>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </RevealGroup>
        ) : (
          <RevealGroup as="ul" role="list" className={styles.grid}>
            {initiatives.map((initiative) => (
              <Reveal as="li" key={initiative._id}>
                <article className={styles.card}>
                  <Link
                    href={`/initiatives/${initiative.slug.current}`}
                    className={styles.cardLink}
                  >
                    <PhotoPlaceholder
                      label={`Initiative: ${initiative.title}`}
                      aspectRatio="4 / 3"
                    />
                    <div className={styles.cardBody}>
                      {initiative.category && (
                        <p className={`eyebrow ${styles.category}`}>
                          {initiative.category}
                        </p>
                      )}
                      <h2 className={styles.cardTitle}>{initiative.title}</h2>
                      <p className={styles.cardSummary}>{initiative.summary}</p>
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </RevealGroup>
        )}
      </div>
    </div>
  );
}
