/**
 * LatestNewsSection — 3 post cards with cover, category, title, date, summary.
 * Empty state shown if no published posts yet.
 */

import Link from "next/link";
import type { PostCard } from "@/lib/sanity/queries";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./LatestNewsSection.module.css";

interface LatestNewsSectionProps {
  posts: PostCard[];
}

function formatPostDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  });
}

function PostCardComponent({ post }: { post: PostCard }) {
  return (
    <article className={styles.card}>
      <Link
        href={`/news/${post.slug.current}`}
        className={styles.cardLink}
      >
        <div className={styles.cardImage}>
          <PhotoPlaceholder
            label={`Cover image for news post: ${post.title}`}
            aspectRatio="16 / 9"
          />
        </div>
        <div className={styles.cardBody}>
          {post.category && (
            <p className={`eyebrow ${styles.category}`}>{post.category}</p>
          )}
          <h3 className={styles.cardTitle}>{post.title}</h3>
          <time className={styles.date} dateTime={post.publishedAt}>
            {formatPostDate(post.publishedAt)}
          </time>
          {post.summary && (
            <p className={styles.summary}>{post.summary}</p>
          )}
        </div>
      </Link>
    </article>
  );
}

export default function LatestNewsSection({ posts }: LatestNewsSectionProps) {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="latest-news-heading">
      <div className="container">
        <Reveal className={styles.header}>
          <div>
            <p className="eyebrow">News</p>
            <h2 id="latest-news-heading" className={styles.heading}>
              From the office
            </h2>
            <p className={styles.intro}>Updates, recaps and what is coming next.</p>
          </div>
          <Link href="/news" className={styles.allLink}>
            All updates →
          </Link>
        </Reveal>

        {posts.length === 0 ? (
          <Reveal>
            <p className="muted">No updates yet. Check back soon.</p>
          </Reveal>
        ) : (
          <RevealGroup as="ul" role="list" className={styles.grid}>
            {posts.map((post) => (
              <Reveal as="li" key={post._id} y={28}>
                <PostCardComponent post={post} />
              </Reveal>
            ))}
          </RevealGroup>
        )}
      </div>
    </section>
  );
}
