import type { Metadata } from "next";
import { getAllInitiatives } from "@/lib/sanity/queries";
import Link from "next/link";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Initiatives",
  description:
    "Programmes and initiatives led by Hon. Damilare Orimoloye in Lagos.",
  alternates: { canonical: "/initiatives" },
};

export default async function InitiativesPage() {
  const initiatives = await getAllInitiatives();

  return (
    <div className="section">
      <div className="container">
        <header className={styles.header}>
          <p className="eyebrow">Programmes</p>
          <h1 className={styles.heading}>Initiatives</h1>
          <p className={styles.intro}>
            Work in sport, fitness and youth engagement across Lagos.
          </p>
        </header>

        {initiatives.length === 0 ? (
          <p className="muted">No initiatives published yet. Check back soon.</p>
        ) : (
          <ul role="list" className={styles.grid}>
            {initiatives.map((initiative) => (
              <li key={initiative._id}>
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
                        <p className={`eyebrow ${styles.category}`}>{initiative.category}</p>
                      )}
                      <h2 className={styles.cardTitle}>{initiative.title}</h2>
                      <p className={styles.cardSummary}>{initiative.summary}</p>
                    </div>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
