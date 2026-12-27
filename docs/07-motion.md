# 07 Motion

Purpose: restraint rules for animation.

- Allowed: opacity and transform only; durations `--dur-fast` 150ms, `--dur-base` 250ms; easing `--ease`.
- Purposeful only: hover/focus feedback, menu open/close, subtle fade-up on first view (once, no replay).
- Never: auto-play video or sliders, parallax, scroll-jacking, looping animation, animation that delays reading.
- Respect `prefers-reduced-motion` (globals.css already neutralises it; don't bypass).
- No animation libraries. CSS only.
- Nothing may cause layout shift (CLS ≤0.1).

> **Overrides approved by the client (27 December 2026) — recorded, not silent:**
> 1. **Lenis 1.3.32** (PR #8): wheel-only smooth scrolling, `syncTouch:false`, `anchors:false`, reduced-motion opt-out — smooths scrolling without scroll-jacking.
> 2. **`motion` v15** (this change): scroll-triggered reveals replace the IntersectionObserver script. Still inside this file's restraint list — opacity + transform only, one-shot (`once: true`), no parallax/scroll-jacking/loops, easing curve matches `--ease`, durations 250–500ms, no layout shift. Reduced motion, print and no-JS are all forced visible by `globals.css` (`[data-reveal]` overrides). Plus a 3px `scaleX` reading-progress bar (`ui/ScrollProgress`, aria-hidden, hidden under reduced motion).
> The "CSS only" line above therefore reads "CSS-first; the two libraries below are the only animation deps approved": `lenis`, `motion`.
