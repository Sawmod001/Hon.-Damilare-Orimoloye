import type { Metadata } from "next";
import { getAllAlbums } from "@/lib/sanity/queries";
import Link from "next/link";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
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
      <div className="container">
        <header className={styles.header}>
          <p className="eyebrow">Gallery</p>
          <h1 className={styles.heading}>Gallery</h1>
        </header>

        {albums.length === 0 ? (
          <p className="muted">No albums yet. Check back soon.</p>
        ) : (
          <ul role="list" className={styles.grid}>
            {albums.map((album) => (
              <li key={album._id}>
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
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
