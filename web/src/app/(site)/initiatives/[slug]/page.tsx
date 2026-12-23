import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllInitiatives, getInitiativeBySlug } from "@/lib/sanity/queries";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import styles from "./page.module.css";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const initiatives = await getAllInitiatives();
  if (initiatives.length === 0 && process.env.ALLOW_TODO === "1") return [{ slug: "todo-placeholder" }];
  return initiatives.map((i) => ({ slug: i.slug.current }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const initiative = await getInitiativeBySlug(slug);
  if (!initiative) return {};
  return {
    title: initiative.seoTitle ?? initiative.title,
    description: initiative.seoDescription ?? initiative.summary,
    alternates: { canonical: `/initiatives/${slug}` },
  };
}

export default async function InitiativeDetailPage({ params }: Props) {
  const { slug } = await params;
  const initiative = await getInitiativeBySlug(slug);
  if (!initiative) notFound();

  return (
    <article className="section">
      <div className="container">
        <header className={styles.header}>
          {initiative.category && (
            <p className="eyebrow">{initiative.category}</p>
          )}
          <h1 className={styles.heading}>{initiative.title}</h1>
          <p className={styles.summary}>{initiative.summary}</p>
        </header>

        <div className={styles.coverImage}>
          <PhotoPlaceholder
            label={`Initiative photo: ${initiative.title}`}
            aspectRatio="16 / 9"
          />
        </div>

        {initiative.highlights && initiative.highlights.length > 0 && (
          <section aria-label="What has been done" className={styles.highlights}>
            <h2 className={styles.sectionTitle}>What has been done</h2>
            <ul className={styles.highlightList}>
              {initiative.highlights.map((h, i) => (
                <li key={i} className={styles.highlightItem}>
                  <time dateTime={h.date}>
                    {new Date(h.date).toLocaleDateString("en-NG", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      timeZone: "Africa/Lagos",
                    })}
                  </time>
                  <span>{h.description}</span>
                  {h.sourceUrl && (
                    <a href={h.sourceUrl} target="_blank" rel="noopener noreferrer">
                      Source: {h.source}
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {initiative.rsvpUrl && (
          <div className={styles.cta}>
            <a
              href={initiative.rsvpUrl}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Take part
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
