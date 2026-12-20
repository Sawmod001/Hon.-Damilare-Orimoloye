/**
 * SiteFooter — Server Component (no client JS needed)
 *
 * Four groups (docs/03):
 *   1. Identity + one-line role
 *   2. Pages
 *   3. Contact/press (TODO(content))
 *   4. Legal
 *
 * Social icons: hidden until verified accounts are supplied (docs/14 item 6).
 * No party/State logos (TODO(brand)).
 */

import Link from "next/link";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import styles from "./SiteFooter.module.css";

const PAGES = [
  { href: "/about", label: "About" },
  { href: "/vision", label: "Vision & Mission" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/news", label: "News" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/get-involved", label: "Get involved" },
  { href: "/contact", label: "Contact & press" },
];

const LEGAL = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
];

const currentYear = new Date().getFullYear();

export default function SiteFooter() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.inner}`}>
        {/* Group 1: Identity */}
        <div className={styles.group}>
          <p className={styles.name}>Damilare Orimoloye</p>
          <p className={styles.role}>
            <TodoPlaceholder type="content" label="Current confirmed title" inline />
          </p>
          <p className={styles.tagline}>Lagos, Nigeria</p>
        </div>

        {/* Group 2: Pages */}
        <nav className={styles.group} aria-label="Footer navigation">
          <p className={`eyebrow ${styles.groupLabel}`}>Pages</p>
          <ul role="list" className={styles.linkList}>
            {PAGES.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={styles.footerLink}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Group 3: Contact */}
        <div className={styles.group}>
          <p className={`eyebrow ${styles.groupLabel}`}>Contact & press</p>
          <ul role="list" className={styles.linkList}>
            <li>
              <TodoPlaceholder type="content" label="Office email address" inline />
            </li>
            <li>
              <Link href="/contact" className={styles.footerLink}>Press enquiries</Link>
            </li>
            <li>
              <Link href="/contact#press-kit" className={styles.footerLink}>Press kit</Link>
            </li>
          </ul>
          {/* Social: TODO(content) — only show verified accounts */}
          <p className={styles.socialNote}>
            <TodoPlaceholder type="content" label="Official social account links (X, Instagram, Facebook, LinkedIn)" inline />
          </p>
        </div>

        {/* Group 4: Legal */}
        <div className={styles.group}>
          <p className={`eyebrow ${styles.groupLabel}`}>Legal</p>
          <ul role="list" className={styles.linkList}>
            {LEGAL.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={styles.footerLink}>{label}</Link>
              </li>
            ))}
          </ul>
          <p className={styles.disclaimer}>
            <TodoPlaceholder type="legal" label="Approved footer disclaimer" inline />
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className="container">
          <p className={styles.copyright}>
            © {currentYear} Damilare Orimoloye. Official website.
          </p>
        </div>
      </div>
    </footer>
  );
}
