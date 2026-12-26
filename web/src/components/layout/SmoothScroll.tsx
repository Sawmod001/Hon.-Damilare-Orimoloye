"use client";

/**
 * SmoothScroll — Lenis wheel/trackpad smooth scrolling (client-only).
 * - NOT started when prefers-reduced-motion: reduce (AGENTS reduced-motion
 *   rule); everything else falls back to native scrolling untouched.
 * - syncTouch stays false: touch scrolling remains native (no scroll
 *   hijacking on phones — the mobile-first rule).
 * - anchors stay false: in-page links (skip link!) keep native focus
 *   behaviour; Lenis adopts the resulting native scroll position.
 * - Registered in lib/smooth-scroll so SiteHeader can stop/start it
 *   around the mobile-menu body lock.
 */

import { useEffect } from "react";
import Lenis from "lenis";
import { registerLenis } from "@/lib/smooth-scroll";

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const lenis = new Lenis({ autoRaf: true, smoothWheel: true });
    registerLenis(lenis);
    return () => {
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
}
