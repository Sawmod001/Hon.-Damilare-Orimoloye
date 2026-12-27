"use client";

/**
 * Reveal / RevealGroup — scroll-triggered fade-up for content blocks.
 *
 * Uses the `motion` library (v15) — a CLIENT-APPROVED override of docs/07
 * "CSS only, no animation libraries" (recorded in CHANGELOG.md and docs/07;
 * same precedent as the Lenis smooth-scroll override).
 *
 * Rules kept from docs/07:
 *   - opacity + transform ONLY (y translate), once per element, no replay;
 *   - no parallax, no scroll-jacking, no looping animation, nothing that
 *     delays reading (elements are revealed as they enter, never before);
 *   - durations ~250–500ms on the docs/07 easing curve cubic-bezier(.2,0,0,1);
 *   - reduced motion / print / no-JS are forced visible by globals.css
 *     (`@media (prefers-reduced-motion: reduce)`, `@media print` and
 *     `@media (scripting: none)` all pin `[data-reveal]` to opacity 1);
 *   - opacity/transform only → no layout shift (CLS stays 0).
 *
 * Usage:
 *   <Reveal>heading block</Reveal>                    — standalone reveal
 *   <RevealGroup as="ul">…<Reveal as="li">…</RevealGroup>  — staggered grid
 *   (children of a RevealGroup inherit its stagger — no own whileInView)
 */

import {
  createContext,
  useContext,
  type ElementType,
  type ReactNode,
} from "react";
import { motion, type Variants } from "motion/react";

/** docs/07 easing — must match `--ease` in tokens.css. */
const EASE = [0.2, 0, 0, 1] as const;
const DURATION = 0.5; // between --dur-fast 150ms and a slow cinematic fade

const GroupContext = createContext(false);

type RevealTag =
  | "div"
  | "li"
  | "ul"
  | "ol"
  | "section"
  | "article"
  | "header"
  | "p"
  | "span"
  | "figure"
  | "h2";

const TAGS: Record<RevealTag, ElementType> = {
  div: motion.div,
  li: motion.li,
  ul: motion.ul,
  ol: motion.ol,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  p: motion.p,
  span: motion.span,
  figure: motion.figure,
  h2: motion.h2,
};

function itemVariants(y: number, delay = 0): Variants {
  return {
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATION, ease: EASE, delay },
    },
  };
}

const viewportOnce = (amount: number) => ({
  once: true, // one-shot, no replay (docs/07)
  amount,
  margin: "0px 0px -8% 0px", // fire just before the block fully enters
});

interface RevealProps {
  children: ReactNode;
  className?: string | undefined;
  /** Standalone only: extra delay after entering the viewport (seconds). */
  delay?: number | undefined;
  /** Translate distance in px (opacity + transform only). */
  y?: number | undefined;
  /** Fraction of the element that must be visible to trigger. */
  amount?: number | undefined;
  as?: RevealTag | undefined;
  id?: string | undefined;
  "aria-label"?: string | undefined;
  "aria-labelledby"?: string | undefined;
}

/** One-shot fade-up when the block scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  amount = 0.25,
  as = "div",
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
}: RevealProps) {
  const inGroup = useContext(GroupContext);
  const Tag = TAGS[as];

  // Inside a RevealGroup the parent drives the stagger via variant
  // propagation — set variants only, no own initial/whileInView.
  // NOTE: no `initial="hidden"` — motion would SSR it as an inline style
  // ATTRIBUTE, which the nonce-only style-src CSP blocks (console errors).
  // The initial hidden state lives in globals.css (`[data-reveal="item"]`)
  // instead; motion takes over client-side via CSSOM, which CSP allows.
  if (inGroup) {
    return (
      <Tag
        className={className}
        id={id}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        variants={itemVariants(y)}
        data-reveal="item"
      >
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      className={className}
      id={id}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      variants={itemVariants(y, delay)}
      whileInView="show"
      viewport={viewportOnce(amount)}
      data-reveal="item"
    >
      {children}
    </Tag>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  className?: string | undefined;
  /** Seconds between sibling reveals (staggerChildren). */
  stagger?: number | undefined;
  /** Seconds before the first child starts. */
  delay?: number | undefined;
  /** Fraction of the GROUP that must be visible to trigger. */
  amount?: number | undefined;
  as?: RevealTag | undefined;
  id?: string | undefined;
  role?: string | undefined;
  "aria-labelledby"?: string | undefined;
}

/** Staggered wrapper: children Reveal components cascade in sequence. */
export function RevealGroup({
  children,
  className,
  stagger = 0.09,
  delay = 0,
  amount = 0.15,
  as = "div",
  id,
  role,
  "aria-labelledby": ariaLabelledBy,
}: RevealGroupProps) {
  const Tag = TAGS[as];

  const variants: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  // No `initial="hidden"` here either — see the note in Reveal: SSR-emitted
  // inline style attributes are blocked by the nonce-only style-src CSP.
  // The stylesheet hides the ITEMS; this group wrapper stays visible.
  return (
    <GroupContext.Provider value={true}>
      <Tag
        className={className}
        id={id}
        role={role}
        aria-labelledby={ariaLabelledBy}
        variants={variants}
        whileInView="show"
        viewport={viewportOnce(amount)}
        data-reveal="group"
      >
        {children}
      </Tag>
    </GroupContext.Provider>
  );
}

export default Reveal;
