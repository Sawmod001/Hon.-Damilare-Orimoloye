import type { Metadata } from "next";
import { getAllAlbums } from "@/lib/sanity/queries";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photo gallery of events and initiatives with Hon. Damilare Orimoloye.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const albums = await getAllAlbums();

  return (
    <div className="section">
      <Breadcrumbs path="/gallery" name="Gallery" />
      <div className="container">
        <Reveal as="header" className={styles.header}>
          <p className="eyebrow">Gallery</p>
          <h1 className={styles.heading}>Gallery</h1>
          <p className={styles.intro}>
            Moments from the field, the court and the community.
          </p>
        </Reveal>

        {albums.length === 0 ? (
          /* One real photo exists (A26 / PROMPT-NEXT-STEPS): show it with a
             placeholder caption; the rest is the A24 §6 empty state. */
          <Reveal className={styles.solo}>
            <figure className={styles.soloFigure}>
              <img
                src="/images/client-supplied/sport-pic-flag-football.jpg"
                alt="Damilare Orimoloye holding a football at a flag football event"
                width={646}
                height={473}
                loading="lazy"
                decoding="async"
                className={styles.soloImg}
              />
              <figcaption className="caption">
                <TodoPlaceholder
                  type="content"
                  label="Caption: PLACE · EVENT · MONTH YEAR (event details unconfirmed)"
                  inline
                />
              </figcaption>
            </figure>
            <p className="muted">Photos coming soon.</p>
          </Reveal>
        ) : (
          <RevealGroup as="ul" role="list" className={styles.grid}>
            {albums.map((album) => (
              <Reveal as="li" key={album._id}>
                <article className={styles.card}>
                  <Link href={`/gallery/${album.slug.current}`} className={styles.cardLink}>
                    <PhotoPlaceholder label={`Album cover: ${album.title}`} aspectRatio="4 / 3" />
                    <div className={styles.cardBody}>
                      <h2 className={styles.cardTitle}>{album.title}</h2>
                      <p className="caption">
                        {album.place && `${album.place.toUpperCase()} · `}
                        {new Date(album.date).toLocaleDateString("en-NG", {
                          month: "long",
                          year: "numeric",
                          timeZone: "Africa/Lagos",
                        }).toUpperCase()}
                      </p>
                      {album.photoCount != null && (
                        <p className={styles.count}>{album.photoCount} photos</p>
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
