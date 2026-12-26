/**
 * Smooth-scroll registry — the single Lenis instance created by
 * components/layout/SmoothScroll.tsx publishes itself here so other
 * client components can pause it without prop drilling.
 *
 * stopSmoothScroll(): before locking page scroll (mobile menu open) —
 *   otherwise Lenis would keep animating towards a stale target and the
 *   page would jump the moment the lock is released.
 * startSmoothScroll(): after the lock is released.
 * Both are no-ops when Lenis is inactive (reduced motion, SSR, tests).
 */

import type Lenis from "lenis";

let instance: Lenis | null = null;

export function registerLenis(next: Lenis | null): void {
  instance = next;
}

export function stopSmoothScroll(): void {
  instance?.stop();
}

export function startSmoothScroll(): void {
  instance?.start();
}
