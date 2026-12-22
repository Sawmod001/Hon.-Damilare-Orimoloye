/**
 * GalleryStripSection — A24 §2.10 photo strip.
 * Hidden until at least 6 real photos exist (A24 §2.10, A26: only 1 event
 * photo exists today). Captions are press-style PLACE · EVENT · MONTH YEAR.
 */

import Link from "next/link";
import type { Photo } from "@/lib/sanity/queries";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import styles from "./GalleryStripSection.module.css";

interface GalleryStripSectionProps {
  photos: Photo[];
}

export default function GalleryStripSection({ photos }: GalleryStripSectionProps) {
  // A24 §2.10: hidden until ≥6 real photos exist.
  if (photos.length < 6) return null;

  return (
    <section className={`section ${styles.section}`} aria-labelledby="gallery-strip-heading">
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className="eyebrow">Gallery</p>
            <h2 id="gallery-strip-heading" className={styles.heading}>
              Lagos, in motion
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
