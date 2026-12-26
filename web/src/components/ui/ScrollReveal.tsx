"use client";

/**
 * ScrollReveal — subtle one-shot fade-up for sections on first view.
 * docs/07: opacity/transform only, once (no replay), CSS only, no libs.
 *
 * Progressive enhancement: without JS every section is visible. The script
 * only ever HIDES sections that are already offscreen at mount, so nothing
 * a visitor is currently looking at flickers, and prefers-reduced-motion
 * skips the effect entirely.
 */
import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section")
    );
    // Only sections entirely below the fold get hidden; the hero and any
    // partially visible section stay static (no delayed reading).
    const pending = sections.filter(
      (el) => el.getBoundingClientRect().top >= window.innerHeight
    );
    if (pending.length === 0) return;

    pending.forEach((el) => el.classList.add("reveal-pending"));
    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-in");
            observer.unobserve(entry.target); // once, no replay
          }
        }
      },
      // Fire just before a section enters the viewport (root bottom minus 10%)
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    pending.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
      pending.forEach((el) =>
        el.classList.remove("reveal-pending", "reveal-in")
      );
    };
  }, []);

  return null;
}
