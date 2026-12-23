"use client";

/**
 * SiteHeader
 * - Sticky, solid background (no blur-only: legibility rule)
 * - Desktop ≥1024: inline nav
 * - Mobile <1024: hamburger → full-screen panel with focus trap
 * - Esc closes menu, focus returns to toggle button
 * - aria-expanded on toggle, aria-modal on panel
 * - Get involved = accent button (rightmost nav item)
 * - No party or State logos (TODO(brand))
 */

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteHeader.module.css";

const NAV_ITEMS = [
  { href: "/about", label: "About" },
  { href: "/vision", label: "Vision & Mission" },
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

  // Esc to close
  useEffect(() => {
    if (!menuOpen) return;
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [menuOpen]);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useFocusTrap(panelRef, menuOpen);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  return (
    <header className={styles.header} role="banner">
      <div className={`container ${styles.inner}`}>
        {/* Wordmark - text until a logo is approved (TODO(brand)).
            The accessible name must contain the visible text "D. Orimoloye",
            so no aria-label is used: the link's own text is its name, and the
            "home" hint is added as visually hidden text. */}
        <Link href="/" className={styles.wordmark}>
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

        {/* Mobile menu toggle */}
        <button
          ref={toggleRef}
          className={styles.menuToggle}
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

      {/* Mobile full-screen panel */}
      {menuOpen && (
        <div
          ref={panelRef}
          id="mobile-menu"
          className={styles.mobilePanel}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Close button at top of panel */}
          <button
            className={styles.panelClose}
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            ✕
          </button>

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

          {/* CTA pinned at bottom of mobile panel */}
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
