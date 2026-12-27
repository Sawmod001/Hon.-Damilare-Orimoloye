/**
 * MethodStripSection — A24 §2.2 "How it works" (NEW in v4).
 * Three short columns: Show up · Make it simple · Keep it going.
 * The third item is a PLAN, so it is labelled as one (AGENTS rule 12).
 */

import styles from "./MethodStripSection.module.css";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";

const STEPS = [
  {
    title: "Show up.",
    body: "Free sessions in public places: a stadium, a court, a pitch.",
    note: "Keep Fit Lagos · Sports Fiesta",
  },
  {
    title: "Make it simple.",
    body: "Clear plans, real partners, regular dates.",
    note: "Keep Fit Lagos runs monthly with the Lagos State Sports Commission",
  },
  {
    title: "Keep it going.",
    body: "Programmes that grow from one stadium to more communities.",
    note: "Plan: Ikorodu next, then 20 LGAs and 37 LCDAs — not yet delivered",
  },
];

export default function MethodStripSection() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="method-heading">
      <div className="container">
        <Reveal>
          <p className="eyebrow">How it works</p>
          <h2 id="method-heading" className={styles.heading}>
            Sport first. Then structure.
          </h2>
        </Reveal>

        <RevealGroup as="ol" role="list" className={styles.grid}>
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} className={styles.step} y={24}>
              <span className={styles.number} aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.body}</p>
                <p className={`caption ${styles.stepNote}`}>{step.note}</p>
              </div>
            </Reveal>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <p className={styles.footnote}>
            Draft. Reflects his background in sports administration and project
            management.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
