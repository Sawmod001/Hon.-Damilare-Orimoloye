/**
 * HeroSection
 * Layout per docs/03:
 *   Mobile: photo (4:5) → caption → eyebrow → H1 → statement → buttons
 *   Desktop ≥1024: text (cols 1–6) | photo + scrim (cols 7–12), face in right third
 *
 * Never overlays text on the face. Dark scrim on left of desktop photo only.
 * Photo placeholder until client supplies original ≥2400px (docs/08).
 * Hero H1 options from docs/22 — marked DRAFT, client must approve.
 */

import Link from "next/link";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import styles from "./HeroSection.module.css";

interface HeroSectionProps {
  youthFormUrl?: string | undefined;
}

export default function HeroSection({ youthFormUrl: _ }: HeroSectionProps) {
  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={`container ${styles.inner}`}>
        {/* Text column */}
        <div className={styles.textCol}>
          <p className={`eyebrow ${styles.eyebrow}`}>
            <TodoPlaceholder type="content" label="Current confirmed title (e.g. Youth Leader, APC Lagos State)" inline />
          </p>

          {/*
            H1 options (docs/22). Client to approve one — DRAFT.
            Rendered at --fs-5 (hero only). Cormorant SC small caps (500).
          */}
          <h1 className={styles.heading}>
            {/* DRAFT: client chooses between these options */}
            Youth leader.<br />
            Sports advocate.<br />
            <span lang="en-NG">Lagos.</span>
          </h1>
          <p className={styles.lead}>
            {/* DRAFT lead from docs/22 — awaiting client approval */}
            Hon. Damilare Orimoloye works with young people and communities
            across Lagos through sport, fitness and youth engagement.
          </p>

          <div className={styles.actions}>
            <Link href="/get-involved" className="btn">
              Get involved
            </Link>
            <Link href="/about" className={`btn btn--secondary ${styles.secondaryBtn}`}>
              About
            </Link>
          </div>
        </div>

        {/* Photo column — photo first on mobile (order: -1 via CSS) */}
        <figure className={styles.photoCol} role="img" aria-label="Photo of Hon. Damilare Orimoloye">
          <div className={styles.photoWrapper}>
            <div className={styles.scrim} aria-hidden="true" />
            <PhotoPlaceholder
              label="Hero portrait of Hon. Damilare Orimoloye (original ≥2400px, see docs/21)"
              aspectRatio="4 / 5"
              className={styles.photo}
            />
          </div>
          <figcaption className="caption">
            <TodoPlaceholder type="content" label="Caption: PLACE · EVENT · MONTH YEAR" inline />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
