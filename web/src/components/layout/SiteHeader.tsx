"use client";

/**
 * SiteHeader
 * - Sticky, solid background (no blur-only: legibility rule)
 * - Desktop ≥1024: inline nav
 * - Mobile <1024: hamburger → panel BELOW the header (top: --header-h)
 *   with focus trap. The hamburger morphs into an X, so the toggle in the
 *   header is the single close control — the old inset:0 panel sat under
 *   the opaque header and hid its own ✕ button behind it.
 * - Esc closes menu, focus returns to toggle button
 * - aria-expanded on toggle, aria-modal on panel
 * - Get involved = accent button (rightmost nav item)
 * - No party or State logos (TODO(brand))
 */

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { startSmoothScroll, stopSmoothScroll } from "@/lib/smooth-scroll";
import styles from "./SiteHeader.module.css";

const NAV_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/vision", label: "Vision" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/news", label: "News" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
] as const;

const CTA = { href: "/get-involved", label: "Get involved" } as const;

function useFocusTrap(containerRef: React.RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    if (!active || !containerRef.current) return;
    const container = containerRef.current;
    const focusable = container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first) return;
    // Move focus into the panel on open
    first.focus();
    function handleKey(e: KeyboardEvent) {
      if (e.key !== "Tab") return;
      if (focusable.length === 0) { e.preventDefault(); return; }
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    }
    container.addEventListener("keydown", handleKey);
    return () => container.removeEventListener("keydown", handleKey);
  }, [active, containerRef]);
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Esc to close; browser back/forward also closes because the route is
  // changing (both fire from event handlers, not from the effect body).
  useEffect(() => {
    if (!menuOpen) return;
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    function handlePopState() {
      setMenuOpen(false);
    }
    document.addEventListener("keydown", handleEsc);
    window.addEventListener("popstate", handlePopState);
    return () => {
      document.removeEventListener("keydown", handleEsc);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [menuOpen]);

  // Prevent body scroll when menu open. Lenis must pause too — otherwise
  // it keeps a stale scroll target and the page jumps when the lock lifts.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) stopSmoothScroll();
    else startSmoothScroll();
    return () => {
      document.body.style.overflow = "";
      startSmoothScroll();
    };
  }, [menuOpen]);

  useFocusTrap(panelRef, menuOpen);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  return (
    <header
      className={[styles.header, menuOpen ? styles.headerOpen : ""].join(" ")}
      role="banner"
    >
      <div className={`container ${styles.inner}`}>
        {/* Wordmark - text until a logo is approved (TODO(brand)).
            The accessible name must contain the visible text "D. Orimoloye",
            so no aria-label is used: the link's own text is its name, and the
            "home" hint is added as visually hidden text. */}
        <Link
          href="/"
          className={styles.wordmark}
          onClick={() => setMenuOpen(false)}
        >
          D. Orimoloye
          <span className="visually-hidden"> — home</span>
        </Link>

        {/* Desktop nav */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <ul role="list" className={styles.navList}>
            {NAV_ITEMS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={[
                    styles.navLink,
                    pathname.startsWith(href) ? styles.navLinkActive : "",
                  ].join(" ")}
                  aria-current={pathname.startsWith(href) ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={CTA.href} className="btn">
                {CTA.label}
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile menu toggle — the single close control: the bars morph
            into an X while the panel is open (CSS handles the transform). */}
        <button
          ref={toggleRef}
          className={[styles.menuToggle, menuOpen ? styles.menuToggleOpen : ""].join(
            " "
          )}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={styles.bar} aria-hidden="true" />
          <span className={styles.bar} aria-hidden="true" />
          <span className={styles.bar} aria-hidden="true" />
        </button>
      </div>

      {/* Mobile panel — fixed BELOW the header (top: --header-h), so the
          morphing toggle above it always stays visible and clickable. */}
      {menuOpen && (
        <div
          ref={panelRef}
          id="mobile-menu"
          className={styles.mobilePanel}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <nav aria-label="Mobile navigation">
            <ul role="list" className={styles.mobileNavList}>
              {NAV_ITEMS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={[
                      styles.mobileNavLink,
                      pathname.startsWith(href) ? styles.mobileNavLinkActive : "",
                    ].join(" ")}
                    aria-current={pathname.startsWith(href) ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA pinned at the bottom of the panel */}
          <div className={styles.mobileCta}>
            <Link href={CTA.href} className="btn" onClick={closeMenu}>
              {CTA.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
