import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllAlbums, getAlbumBySlug } from "@/lib/sanity/queries";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./page.module.css";

interface Props { params: Promise<{ slug: string }>; }

export async function generateStaticParams() {
  const albums = await getAllAlbums();
  if (albums.length === 0 && process.env.ALLOW_TODO === "1") return [{ slug: "todo-placeholder" }];
  return albums.map((a) => ({ slug: a.slug.current }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const album = await getAlbumBySlug(slug);
  if (!album) return {};
  return {
    title: album.title,
    alternates: { canonical: `/gallery/${slug}` },
  };
}

export default async function AlbumDetailPage({ params }: Props) {
  const { slug } = await params;
  const album = await getAlbumBySlug(slug);
  if (!album) notFound();

  return (
    <div className="section">
      <Breadcrumbs path={`/gallery/${slug}`} name={album.title} />
      <div className="container">
        <Reveal as="header" className={styles.header}>
          <p className="eyebrow">Gallery</p>
          <h1 className={styles.heading}>{album.title}</h1>
          <p className="caption">
            {album.place && `${album.place.toUpperCase()} · `}
            {new Date(album.date).toLocaleDateString("en-NG", {
              month: "long",
              year: "numeric",
              timeZone: "Africa/Lagos",
            }).toUpperCase()}
          </p>
        </Reveal>

        {!album.photos || album.photos.length === 0 ? (
          <Reveal>
            <p className="muted">No photos in this album yet.</p>
          </Reveal>
        ) : (
          <RevealGroup as="ul" role="list" className={styles.grid}>
            {album.photos.map((photo) => (
              <Reveal as="li" key={photo._key}>
                <figure className={styles.figure}>
                  <PhotoPlaceholder label={photo.alt} aspectRatio="4 / 3" />
                  <figcaption className="caption">{photo.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </RevealGroup>
        )}
      </div>
    </div>
  );
}
