/**
 * GalleryStripSection — 6 photos in a responsive grid (no auto-scroll).
 * Each photo links to the album page. Captions are press-style.
 * Empty state: section hidden if no approved photos yet.
 */

import Link from "next/link";
import type { Photo } from "@/lib/sanity/queries";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import styles from "./GalleryStripSection.module.css";

interface GalleryStripSectionProps {
  photos: Photo[];
}

export default function GalleryStripSection({ photos }: GalleryStripSectionProps) {
  if (photos.length === 0) return null;

  return (
    <section className={`section ${styles.section}`} aria-labelledby="gallery-strip-heading">
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className="eyebrow">Gallery</p>
            <h2 id="gallery-strip-heading" className={styles.heading}>
              In pictures
            </h2>
          </div>
          <Link href="/gallery" className={styles.allLink}>
            All albums →
          </Link>
        </div>

        <ul role="list" className={styles.grid}>
          {photos.map((photo) => (
            <li key={photo._key}>
              <figure className={styles.figure}>
                <div className={styles.imageWrap}>
                  {/* TODO: use next/image with urlFor(photo.image) when Sanity is connected */}
                  <PhotoPlaceholder
                    label={photo.alt || "Event photo"}
                    aspectRatio="4 / 3"
                  />
                </div>
                <figcaption className="caption">{photo.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
