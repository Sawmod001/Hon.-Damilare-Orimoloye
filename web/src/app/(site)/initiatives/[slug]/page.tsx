import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllInitiatives, getInitiativeBySlug } from "@/lib/sanity/queries";
import {
  FALLBACK_INITIATIVES,
  getFallbackInitiative,
} from "@/lib/initiative-fallback";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./page.module.css";

interface Props {
  params: Promise<{ slug: string }>;
}

/**
 * Client-supplied flag football photo (A24 §5.2, A26).
 * Byte-identical copy of assets/client-supplied/sport-pic-flag-football.jpg
 * (SHA-256 verified); logged in data/image-licences-addendum.csv.
 * Plain <img>: next/image's inline style is blocked by the nonce-only CSP.
 */
const FLAG_FOOTBALL_PHOTO = {
  src: "/images/client-supplied/sport-pic-flag-football.jpg",
  width: 646,
  height: 473,
  alt: "Damilare Orimoloye holding a football at a flag football event",
};

export async function generateStaticParams() {
  const initiatives = await getAllInitiatives();
  if (initiatives.length === 0) {
    return FALLBACK_INITIATIVES.map((i) => ({ slug: i.slug }));
  }
  return initiatives.map((i) => ({ slug: i.slug.current }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const initiative = await getInitiativeBySlug(slug);
  if (initiative) {
    return {
      title: initiative.seoTitle ?? initiative.title,
      description: initiative.seoDescription ?? initiative.summary,
      alternates: { canonical: `/initiatives/${slug}` },
    };
  }
  // Static fallback (A24 §5, §11) — absolute: the titles already contain
  // the full format the content bible specifies.
  const fallback = getFallbackInitiative(slug);
  if (!fallback) return {};
  return {
    title: { absolute: fallback.seoTitle },
    description: fallback.seoDescription,
    alternates: { canonical: `/initiatives/${slug}` },
  };
}

export default async function InitiativeDetailPage({ params }: Props) {
  const { slug } = await params;
  const initiative = await getInitiativeBySlug(slug);

  if (!initiative) {
    const fallback = getFallbackInitiative(slug);
    if (!fallback) notFound();

    const isFlagFootball = fallback.slug === "flag-football";

    return (
      <article className="section">
        <Breadcrumbs
          path={`/initiatives/${fallback.slug}`}
          name={fallback.title}
        />
        <div className="container">
          <Reveal as="header" className={styles.header}>
            <p className="eyebrow">{fallback.category}</p>
            <h1 className={styles.heading}>{fallback.title}</h1>
            <p className={styles.summary}>{fallback.summary}</p>
          </Reveal>

          <Reveal>
            {isFlagFootball ? (
              <figure className={styles.photo}>
                <img
                  src={FLAG_FOOTBALL_PHOTO.src}
                  alt={FLAG_FOOTBALL_PHOTO.alt}
                  width={FLAG_FOOTBALL_PHOTO.width}
                  height={FLAG_FOOTBALL_PHOTO.height}
                  loading="lazy"
                  decoding="async"
                  className={styles.photoImg}
                />
                <figcaption className="caption">
                  <TodoPlaceholder
                    type="content"
                    label="Caption: PLACE · EVENT · MONTH YEAR (event details and people in frame unconfirmed)"
                    inline
                  />
                </figcaption>
              </figure>
            ) : (
              <div className={styles.coverImage}>
                <PhotoPlaceholder
                  label={`Initiative photo: ${fallback.title}`}
                  aspectRatio="16 / 9"
                />
              </div>
            )}
          </Reveal>

          <Reveal className={styles.body}>
            {fallback.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            {fallback.slug === "keep-fit-lagos" && (
              <p>
                Turn up, wear comfortable clothes, bring water.{" "}
                <TodoPlaceholder
                  type="content"
                  label="Next date, time and venue"
                  inline
                />
              </p>
            )}
            {fallback.todo && (
              <TodoPlaceholder type="content" label={fallback.todo} />
            )}
          </Reveal>

          <p className={styles.sources}>
            Sources:{" "}
            {fallback.sources.map((s, i) => (
              <span key={s.id}>
                {i > 0 && ", "}
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.id}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </span>
            ))}
          </p>

          {fallback.slug === "keep-fit-lagos" && (
            <Reveal className={styles.cta}>
              <Link href="/events" className="btn">
                Come to the next session
              </Link>
            </Reveal>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="section">
      <Breadcrumbs
        path={`/initiatives/${slug}`}
        name={initiative.title}
      />
      <div className="container">
        <Reveal as="header" className={styles.header}>
          {initiative.category && (
            <p className="eyebrow">{initiative.category}</p>
          )}
          <h1 className={styles.heading}>{initiative.title}</h1>
          <p className={styles.summary}>{initiative.summary}</p>
        </Reveal>

        <Reveal className={styles.coverImage}>
          <PhotoPlaceholder
            label={`Initiative photo: ${initiative.title}`}
            aspectRatio="16 / 9"
          />
        </Reveal>

        {initiative.highlights && initiative.highlights.length > 0 && (
          <section aria-label="What has been done" className={styles.highlights}>
            <h2 className={styles.sectionTitle}>What has been done</h2>
            <RevealGroup as="ul" className={styles.highlightList}>
              {initiative.highlights.map((h, i) => (
                <Reveal as="li" key={i} className={styles.highlightItem}>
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
                </Reveal>
              ))}
            </RevealGroup>
          </section>
        )}

        {initiative.rsvpUrl && (
          <Reveal className={styles.cta}>
            <a
              href={initiative.rsvpUrl}
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Take part
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </Reveal>
        )}
      </div>
    </article>
  );
}
