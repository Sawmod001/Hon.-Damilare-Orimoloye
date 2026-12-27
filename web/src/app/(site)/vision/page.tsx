import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import styles from "./page.module.css";

/**
 * Vision page — A24 §4 (DRAFT, client to approve).
 * Priority copy comes from A24 §4; links go to the initiative or the
 * registration page named there.
 */

export const metadata: Metadata = {
  // A24 §11 — absolute so the layout template does not append the name twice.
  title: { absolute: "Vision | Damilare Orimoloye" },
  description:
    "Healthy communities, sport for young people and a voice for youth in Lagos.",
  alternates: { canonical: "/vision" },
};

const PRIORITIES = [
  {
    key: "health",
    number: "1",
    title: "Healthy communities.",
    body: "Regular, free fitness and health information within reach of every community.",
    links: [{ label: "Keep Fit Lagos", href: "/initiatives/keep-fit-lagos" }],
  },
  {
    key: "sport",
    number: "2",
    title: "Sport for young people.",
    body: "A place to play, train and compete, from football to flag football.",
    links: [
      { label: "Flag football", href: "/initiatives" },
      { label: "Supporting local football (plan)", href: "/initiatives" },
    ],
  },
  {
    key: "voice",
    number: "3",
    title: "A voice for youth.",
    body: "Spaces where young people can speak, listen and take part peacefully.",
    links: [{ label: "Register", href: "/get-involved/youth" }],
  },
];

export default function VisionPage() {
  return (
    <article className="section">
      <Breadcrumbs path="/vision" name="Vision" />
      <div className="container">
        <Reveal as="header" className={styles.header}>
          <p className="eyebrow">Vision</p>
          <h1>Our vision for young Lagos</h1>
          <p className={styles.intro}>
            Sport brings people together. Good planning keeps them coming
            back. Here is what that means for young Lagosians.{" "}
            <TodoPlaceholder
              type="content"
              label="DRAFT through-line for client to approve (A24 §0)"
              inline
            />
          </p>
        </Reveal>

        <RevealGroup as="ol" className={styles.list}>
          {PRIORITIES.map((p) => (
            <Reveal as="li" key={p.key} className={styles.card}>
              <span className={styles.number} aria-hidden="true">
                {p.number}
              </span>
              <div>
                <h2 className={styles.cardTitle}>{p.title}</h2>
                <p className={styles.cardBody}>{p.body}</p>
                <p className={styles.cardLinks}>
                  {p.links.map((l, i) => (
                    <span key={l.label}>
                      {i > 0 && " · "}
                      <Link href={l.href}>{l.label}</Link>
                    </span>
                  ))}
                </p>
              </div>
            </Reveal>
          ))}
          <Reveal as="li" className={styles.card}>
            <span className={styles.number} aria-hidden="true">
              4
            </span>
            <div>
              <h2 className={styles.cardTitle}>Opportunity</h2>
              <TodoPlaceholder
                type="content"
                label="Fourth priority: programmes only if the client supplies them (A24 §4)"
              />
            </div>
          </Reveal>
        </RevealGroup>

        <Reveal className={styles.quoteSlot}>
          <TodoPlaceholder
            type="content"
            label="Approved quote with source and date (A24 §4 quote slot)"
          />
        </Reveal>

        <Reveal className={styles.cta}>
          <Link href="/get-involved/youth" className="btn">
            Join the movement
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
