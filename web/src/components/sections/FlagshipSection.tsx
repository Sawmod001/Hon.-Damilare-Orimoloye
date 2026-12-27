/**
 * FlagshipSection — A24 §2.5 "Flagship: Keep Fit Lagos".
 * Facts only from sourced copy (S1, S4, S5); the next session date is a
 * visible TODO until the office confirms it.
 */

import Link from "next/link";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./FlagshipSection.module.css";

const FACT_CHIPS = [
  "Free",
  "Since December 2023",
  "Mobolaji Johnson Arena, Onikan",
  "With the Lagos State Sports Commission",
];

export default function FlagshipSection() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="flagship-heading">
      <div className="container">
        <div className={styles.inner}>
          <Reveal className={styles.text}>
            <p className="eyebrow">Flagship programme</p>
            <h2 id="flagship-heading" className={styles.heading}>
              Free fitness, every month
            </h2>
            <p className={styles.body}>
              Keep Fit Lagos is a free, instructor-led workout with health checks
              and wellness tips, open to everyone. It began at Mobolaji Johnson
              Arena in Onikan in December 2023 and celebrated its first
              anniversary with a fiesta on 28 December 2024. Wear something
              comfortable. Bring a friend.
            </p>

            <RevealGroup as="ul" role="list" className={styles.chips} stagger={0.06}>
              {FACT_CHIPS.map((chip) => (
                <Reveal as="li" key={chip} className={styles.chip} y={12}>
                  {chip}
                </Reveal>
              ))}
            </RevealGroup>

            <Reveal delay={0.15}>
              <div className={styles.actions}>
                <Link href="/initiatives/keep-fit-lagos" className="btn">
                  See Keep Fit Lagos
                </Link>
                <span className={styles.nextSession}>
                  <TodoPlaceholder
                    type="content"
                    label="Next session date, time and venue"
                    inline
                  />
                </span>
              </div>
            </Reveal>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
