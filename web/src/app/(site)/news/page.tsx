import type { Metadata } from "next";
import { getAllPosts } from "@/lib/sanity/queries";
import { FALLBACK_POSTS } from "@/lib/news-fallback";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./page.module.css";

/**
 * News index — A24 §6.
 * CMS cards win when documents exist; otherwise the eight sourced press
 * fallbacks render (see src/lib/news-fallback.ts). The empty state is kept
 * only for the case where neither the CMS nor the fallback has anything.
 */

export const metadata: Metadata = {
  title: "News",
  description: "Latest news and statements from Hon. Damilare Orimoloye.",
  alternates: { canonical: "/news" },
};

interface NewsCard {
  key: string;
  href: string;
  title: string;
  publishedAt: string;
  category?: string | undefined;
  summary?: string | undefined;
}

export default async function NewsPage() {
  const posts = await getAllPosts();

  const cards: NewsCard[] =
    posts.length > 0
      ? posts.map((post) => ({
          key: post._id,
          href: `/news/${post.slug.current}`,
          title: post.title,
          publishedAt: post.publishedAt,
          category: post.category,
          summary: post.summary,
        }))
      : FALLBACK_POSTS.map((post) => ({
          key: post.slug,
          href: `/news/${post.slug}`,
          title: post.title,
          publishedAt: post.publishedAt,
          category: post.category,
          summary: post.summary,
        }));

  return (
    <div className="section">
      <Breadcrumbs path="/news" name="News" />
      <div className="container">
        <Reveal as="header" className={styles.header}>
          <p className="eyebrow">News</p>
          <h1 className={styles.heading}>From the office</h1>
          <p className={styles.intro}>
            Updates and recaps from Damilare Orimoloye&apos;s office.
          </p>
        </Reveal>

        {cards.length === 0 ? (
          <Reveal>
            <p className="muted">No updates yet. Check back soon.</p>
          </Reveal>
        ) : (
          <RevealGroup as="ul" role="list" className={styles.grid}>
            {cards.map((post) => (
              <Reveal as="li" key={post.key}>
                <article className={styles.card}>
                  <Link href={post.href} className={styles.cardLink}>
                    <PhotoPlaceholder label={post.title} aspectRatio="16 / 9" />
                    <div className={styles.cardBody}>
                      {post.category && (
                        <p className={`eyebrow ${styles.category}`}>
                          {post.category}
                        </p>
                      )}
                      <h2 className={styles.cardTitle}>{post.title}</h2>
                      <time dateTime={post.publishedAt} className={styles.date}>
                        {new Date(post.publishedAt).toLocaleDateString("en-NG", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          timeZone: "Africa/Lagos",
                        })}
                      </time>
                      {post.summary && (
                        <p className={styles.summary}>{post.summary}</p>
                      )}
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
