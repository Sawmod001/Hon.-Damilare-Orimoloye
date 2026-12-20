/**
 * Custom 404 page — helpful, not dead-end.
 * Uses the (site) layout via the global not-found, so header/footer display.
 */

import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className={`section ${styles.wrapper}`}>
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className={styles.heading}>Page not found</h1>
        <p className={styles.body}>
          The page you are looking for does not exist or has been moved.
        </p>
        <nav aria-label="Suggested pages" className={styles.links}>
          <ul role="list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/initiatives">Initiatives</Link></li>
            <li><Link href="/news">News</Link></li>
            <li><Link href="/events">Events</Link></li>
            <li><Link href="/get-involved">Get involved</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
