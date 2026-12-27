/**
 * GalleryStripSection — A24 §2.10 photo strip.
 * Hidden until at least 6 real photos exist (A24 §2.10, A26: only 1 event
 * photo exists today). Captions are press-style PLACE · EVENT · MONTH YEAR.
 */

import Link from "next/link";
import type { Photo } from "@/lib/sanity/queries";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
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
        <Reveal className={styles.header}>
          <div>
            <p className="eyebrow">Gallery</p>
            <h2 id="gallery-strip-heading" className={styles.heading}>
              Lagos, in motion
            </h2>
          </div>
          <Link href="/gallery" className={styles.allLink}>
            All albums →
          </Link>
        </Reveal>

        <RevealGroup as="ul" role="list" className={styles.grid} stagger={0.07}>
          {photos.map((photo) => (
            <Reveal as="li" key={photo._key} y={24}>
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
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
