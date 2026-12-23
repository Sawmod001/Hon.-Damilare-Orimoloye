import type { Metadata } from "next";
import { getAllPosts } from "@/lib/sanity/queries";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "News",
  description: "Latest news and statements from Hon. Damilare Orimoloye.",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const posts = await getAllPosts();

  return (
    <div className="section">
      <Breadcrumbs path="/news" name="News" />
      <div className="container">
        <header className={styles.header}>
          <p className="eyebrow">News</p>
          <h1 className={styles.heading}>From the office</h1>
          <p className={styles.intro}>
            Updates and recaps from Damilare Orimoloye&apos;s office.
          </p>
        </header>

        {posts.length === 0 ? (
          <p className="muted">No updates yet. Check back soon.</p>
        ) : (
          <ul role="list" className={styles.grid}>
            {posts.map((post) => (
              <li key={post._id}>
                <article className={styles.card}>
                  <Link href={`/news/${post.slug.current}`} className={styles.cardLink}>
                    <PhotoPlaceholder label={post.title} aspectRatio="16 / 9" />
                    <div className={styles.cardBody}>
                      {post.category && (
                        <p className={`eyebrow ${styles.category}`}>{post.category}</p>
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
                      {post.summary && <p className={styles.summary}>{post.summary}</p>}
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
