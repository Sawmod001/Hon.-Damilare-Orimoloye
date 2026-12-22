/**
 * HeroSection — A25 hero spec (v4 interim) with A24 §2.1 copy.
 *
 * Layers (back to front): navy base + vignette → portrait (bottom-right,
 * blended into the navy with a CSS mask — the supplied photo has a dark
 * background, so no cut-out yet, A26 §3) → text block → press caption.
 * Mobile: portrait first (4:5, fades to ink at the bottom), text below in
 * normal flow — never text over the face (A25 breakpoints).
 *
 * INTERIM flag (A26): shown while siteSettings.heroImageStatus is not
 * "final". The bundled image is 447px; the production build gate
 * (scripts/hero-image-check.mjs) fails below 1200px unless ALLOW_TODO=1.
 *
 * Copy source: docs/A24-content-bible.md §2.1 (DRAFT, client to approve).
 */

import Link from "next/link";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import styles from "./HeroSection.module.css";

interface HeroSectionProps {
  /** Resolved hero image: CMS siteSettings.heroImage when set, else the
   *  bundled interim file (web/public/images/client-supplied/). */
  heroImageSrc: string;
  heroImageStatus?: "interim" | "final" | undefined;
}

export default function HeroSection({
  heroImageSrc,
  heroImageStatus = "interim",
}: HeroSectionProps) {
  const interim = heroImageStatus !== "final";

  return (
    <section className={styles.hero} aria-label="Introduction">
      {interim && (
        <p className={styles.interimFlag}>
          INTERIM — low-resolution client portrait (447 px) while we wait for
          the original 2400&nbsp;px file (A26).
        </p>
      )}

      <div className={`container ${styles.inner}`}>
        {/* Text column (cols 1–7 on desktop, vertically centred) */}
        <div className={styles.textCol}>
          <p className={`eyebrow ${styles.eyebrow}`}>
            {/* Verified title (A24 §2.1, source S9). Government/party titles
                that are unconfirmed render as TODO elsewhere. */}
            Youth Leader · APC Lagos State
          </p>

          <h1 className={styles.heading}>Empowering Lagos Youth Through Sport and Service</h1>

          <p className={styles.lead}>
            From free monthly workouts to grassroots football, Damilare Orimoloye
            turns energy into programmes young Lagosians can join.
          </p>

          <div className={styles.actions}>
            <Link href="/get-involved/youth" className="btn">
              Join the movement
            </Link>
            <Link href="/about" className={`btn btn--secondary ${styles.secondaryBtn}`}>
              Meet Damilare
            </Link>
          </div>
        </div>

        {/* Portrait column — first on mobile (order: -1 via CSS) */}
        <figure className={styles.photoCol}>
          <div className={styles.photoFrame}>
            {/*
              Plain <img>, not next/image: the CSP style-src is nonce-only
              (src/lib/security/cspNonce.ts) and next/image's `fill` mode
              injects a style attribute, which the browser blocks. The
              optimizer is not needed here — the bundled file is 17 KB, and
              the CMS swap path builds a resized WebP URL on cdn.sanity.io.
            */}
            <img
              src={heroImageSrc}
              alt="Damilare Orimoloye, Youth Leader, APC Lagos State, in a studio portrait"
              width={447}
              height={447}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className={styles.portrait}
            />
          </div>
          <figcaption className={styles.caption}>
            <TodoPlaceholder
              type="content"
              label="Caption: PLACE · EVENT · MONTH YEAR (photo provenance unconfirmed, A26)"
              inline
            />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
