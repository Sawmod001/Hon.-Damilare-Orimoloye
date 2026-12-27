"use client";

/**
 * ScrollProgress — thin gold reading-progress bar pinned to the top edge.
 * Purely informational (how far down the page you are), not decorative:
 *   - opacity/transform only (scaleX), no layout impact, no CLS;
 *   - aria-hidden: it duplicates information the scrollbar already gives;
 *   - hidden entirely under prefers-reduced-motion (globals.css);
 *   - sits above the header (z-index 300) but pointer-events: none, so it
 *     can never intercept a tap on the menu.
 *
 * CSP note: the bar is a PLAIN div server-side (the stylesheet pins it at
 * scaleX(0)) — motion must not emit `style="transform:scaleX(0)"` as an
 * HTML attribute, because style-src is nonce-only and server-rendered
 * style attributes are blocked (console errors). After hydration the
 * motion useScroll/useSpring MotionValue is written straight to the
 * element via CSSOM, which CSP does not restrict.
 */
import { useEffect, useRef } from "react";
import { useScroll, useSpring } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // CSSOM write: allowed by CSP (unlike a style attribute in the markup)
    const apply = (v: number) => {
      el.style.transform = `scaleX(${v})`;
    };
    apply(scaleX.get());
    return scaleX.on("change", apply);
  }, [scaleX]);

  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}
