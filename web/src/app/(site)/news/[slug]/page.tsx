import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import { articleJsonLd } from "@/lib/seo/jsonld";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import JsonLd from "@/components/ui/JsonLd";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import styles from "./page.module.css";

interface Props { params: Promise<{ slug: string }>; }

export async function generateStaticParams() {
  const posts = await getAllPosts();
  if (posts.length === 0 && process.env.ALLOW_TODO === "1") return [{ slug: "todo-placeholder" }];
  return posts.map((p) => ({ slug: p.slug.current }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.summary,
    alternates: { canonical: `/news/${slug}` },
  };
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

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
        <header className={styles.header}>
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
        </header>

        <div className={styles.coverImage}>
          <PhotoPlaceholder label={`Cover image: ${post.title}`} aspectRatio="16 / 9" />
          {post.coverImage?.caption && (
            <figcaption className="caption">{post.coverImage.caption}</figcaption>
          )}
        </div>

        <div className={`prose ${styles.body}`}>
          {/* Portable Text rendered here in Phase 4 */}
          <p className="muted">Post body — will be rendered from CMS rich text in Phase 4.</p>
        </div>
      </div>
    </article>
  );
}
