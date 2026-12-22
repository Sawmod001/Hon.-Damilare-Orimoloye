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
          We can&apos;t find that page. Try the{" "}
          <Link href="/">home page</Link>,{" "}
          <Link href="/initiatives/keep-fit-lagos">Keep Fit Lagos</Link> or{" "}
          <Link href="/get-involved">Get involved</Link>.
        </p>
        <nav aria-label="Suggested pages" className={styles.links}>
          <ul role="list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/initiatives/keep-fit-lagos">Keep Fit Lagos</Link></li>
            <li><Link href="/get-involved">Get involved</Link></li>
            <li><Link href="/about">About</Link></li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
