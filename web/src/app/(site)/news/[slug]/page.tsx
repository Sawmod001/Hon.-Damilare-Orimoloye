import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/sanity/queries";
import {
  FALLBACK_POSTS,
  getFallbackPost,
} from "@/lib/news-fallback";
import { urlFor } from "@/lib/sanity/image";
import { articleJsonLd } from "@/lib/seo/jsonld";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import JsonLd from "@/components/ui/JsonLd";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./page.module.css";

interface Props { params: Promise<{ slug: string }>; }

/**
 * News detail — A24 §6. The CMS document wins for a slug; otherwise the
 * sourced press fallback renders (src/lib/news-fallback.ts). notFound() only
 * when neither exists.
 */
export async function generateStaticParams() {
  const posts = await getAllPosts();
  if (posts.length === 0) return FALLBACK_POSTS.map((p) => ({ slug: p.slug }));
  return posts.map((p) => ({ slug: p.slug.current }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (post) {
    return {
      title: post.seoTitle ?? post.title,
      description: post.seoDescription ?? post.summary,
      alternates: { canonical: `/news/${slug}` },
    };
  }
  // Static fallback — absolute: the titles already contain the full format
  // the content bible specifies (same convention as initiatives/[slug]).
  const fallback = getFallbackPost(slug);
  if (!fallback) return {};
  return {
    title: { absolute: fallback.seoTitle },
    description: fallback.seoDescription,
    alternates: { canonical: `/news/${slug}` },
  };
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    const fallback = getFallbackPost(slug);
    if (!fallback) notFound();

    return (
      <article className="section">
        <Breadcrumbs path={`/news/${fallback.slug}`} name={fallback.title} />
        {/* docs/09 — Article on /news/[slug]. No image or dateModified: the
            fallback has no cover and no modification date (docs/14 item 3). */}
        <JsonLd
          data={articleJsonLd({
            title: fallback.title,
            slug: fallback.slug,
            publishedAt: fallback.publishedAt,
            description: fallback.seoDescription,
            category: fallback.category,
          })}
        />
        <div className="container">
          <Reveal as="header" className={styles.header}>
            <p className="eyebrow">{fallback.category}</p>
            <h1 className={styles.heading}>{fallback.title}</h1>
            <time dateTime={fallback.publishedAt} className={styles.date}>
              {new Date(fallback.publishedAt).toLocaleDateString("en-NG", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Africa/Lagos",
              })}
            </time>
          </Reveal>

          <Reveal className={styles.coverImage}>
            <PhotoPlaceholder
              label={`Cover image: ${fallback.title}`}
              aspectRatio="16 / 9"
            />
          </Reveal>

          <Reveal className={`prose ${styles.body}`}>
            {fallback.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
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
        </div>
      </article>
    );
  }

  return (
    <article className="section">
      <Breadcrumbs path={`/news/${slug}`} name={post.title} />
      {/* docs/09 — Article on /news/[slug]. `image` is omitted until the CMS
          has a real cover; the page ships placeholder covers (docs/14 item 3). */}
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          slug,
          publishedAt: post.publishedAt,
          updatedAt: post._updatedAt,
          description: post.seoDescription ?? post.summary,
          category: post.category,
          imageUrl: post.coverImage ? urlFor(post.coverImage).url() : undefined,
        })}
      />
      <div className="container">
        <Reveal as="header" className={styles.header}>
          {post.category && <p className="eyebrow">{post.category}</p>}
          <h1 className={styles.heading}>{post.title}</h1>
          <time dateTime={post.publishedAt} className={styles.date}>
            {new Date(post.publishedAt).toLocaleDateString("en-NG", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "Africa/Lagos",
            })}
          </time>
        </Reveal>

        <Reveal className={styles.coverImage}>
          <PhotoPlaceholder label={`Cover image: ${post.title}`} aspectRatio="16 / 9" />
          {post.coverImage?.caption && (
            <figcaption className="caption">{post.coverImage.caption}</figcaption>
          )}
        </Reveal>

        <Reveal className={`prose ${styles.body}`}>
          {/* Portable Text rendered here in Phase 4 */}
          <p className="muted">Post body — will be rendered from CMS rich text in Phase 4.</p>
        </Reveal>
      </div>
    </article>
  );
}
