/**
 * AboutPreviewSection — A24 §2.3 "Meet Damilare" (DRAFT, client to approve).
 * Credentials stay a visible TODO until the client confirms them (A24 §3).
 */

import Link from "next/link";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./AboutPreviewSection.module.css";

export default function AboutPreviewSection() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="about-preview-heading">
      <div className="container">
        <div className={styles.inner}>
          {/* Text */}
          <Reveal className={styles.text}>
            <p className="eyebrow">Meet Damilare</p>
            <h2 id="about-preview-heading" className={styles.heading}>
              A sports administrator who starts with young people
            </h2>
            <p className={styles.body}>
              Damilare Orimoloye is a Lagos youth leader, sports administrator
              and project manager. He holds an MBA, a PMP and an MSc in
              Industrial and Organisational Psychology{" "}
              <TodoPlaceholder
                type="content"
                label="Client to confirm credentials: MBA, PMP, MSc I/O Psychology"
                inline
              />
              . Since December 2023 he has convened Keep Fit Lagos, a free
              monthly workout at Mobolaji Johnson Arena, and he has backed flag
              football and Lagos football clubs.
            </p>
            <Link href="/about" className={styles.link}>
              Read his story →
            </Link>
          </Reveal>

          {/* Headshot placeholder */}
          <Reveal
            as="figure"
            className={styles.image}
            delay={0.15}
            y={28}
            aria-label="Photo of Damilare Orimoloye"
          >
            <PhotoPlaceholder
              label="Headshot or portrait (from client, see docs/21)"
              aspectRatio="4 / 5"
            />
            <figcaption className="caption">
              <TodoPlaceholder type="content" label="Caption: PLACE · EVENT · MONTH YEAR" inline />
            </figcaption>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
