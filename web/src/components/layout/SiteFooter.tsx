/**
 * SiteFooter — Server Component (no client JS needed)
 *
 * A24 §1 footer:
 *   Tagline: "Active youth. United communities."
 *   Blocks: Explore · Take part (Register, Volunteer) · Press and contact ·
 *           Legal
 *   Note: "Official website of Hon. Damilare Orimoloye." + approved
 *         disclaimer [TODO(legal)].
 *
 * Social icons: hidden until verified accounts are supplied (docs/14 item 6).
 * No party/State logos (TODO(brand)).
 */

import Link from "next/link";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import styles from "./SiteFooter.module.css";

const EXPLORE = [
  { href: "/about", label: "About" },
  { href: "/vision", label: "Vision" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/news", label: "News" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/get-involved", label: "Get involved" },
];

const TAKE_PART = [
  { href: "/get-involved/youth", label: "Register as a young person" },
  { href: "/get-involved/volunteer", label: "Volunteer" },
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
          <p className={styles.role}>Youth Leader · APC Lagos State</p>
          <p className={styles.tagline}>Active youth. United communities.</p>
        </div>

        {/* Group 2: Explore */}
        <nav className={styles.group} aria-label="Footer navigation">
          <p className={`eyebrow ${styles.groupLabel}`}>Explore</p>
          <ul role="list" className={styles.linkList}>
            {EXPLORE.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={styles.footerLink}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Group 3: Take part */}
        <nav className={styles.group} aria-label="Take part">
          <p className={`eyebrow ${styles.groupLabel}`}>Take part</p>
          <ul role="list" className={styles.linkList}>
            {TAKE_PART.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={styles.footerLink}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Group 4: Press and contact */}
        <div className={styles.group}>
          <p className={`eyebrow ${styles.groupLabel}`}>Press and contact</p>
          <ul role="list" className={styles.linkList}>
            <li>
              <Link href="/contact" className={styles.footerLink}>Contact the office</Link>
            </li>
            <li>
              <Link href="/contact#press-kit" className={styles.footerLink}>Press kit</Link>
            </li>
            <li>
              <TodoPlaceholder type="content" label="Office email address" inline />
            </li>
          </ul>
          {/* Social: TODO(content) — only show verified accounts */}
          <p className={styles.socialNote}>
            <TodoPlaceholder type="content" label="Official social account links (X, Instagram, Facebook, LinkedIn)" inline />
          </p>
        </div>

        {/* Group 5: Legal */}
        <div className={styles.group}>
          <p className={`eyebrow ${styles.groupLabel}`}>Legal</p>
          <ul role="list" className={styles.linkList}>
            {LEGAL.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={styles.footerLink}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar — A24 §1 footer note */}
      <div className={styles.bottom}>
        <div className="container">
          <p className={styles.copyright}>
            © {currentYear} Damilare Orimoloye. Official website of Hon.
            Damilare Orimoloye.{" "}
            <TodoPlaceholder type="legal" label="Approved footer disclaimer (A24 §1)" inline />
          </p>
        </div>
      </div>
    </footer>
  );
}
