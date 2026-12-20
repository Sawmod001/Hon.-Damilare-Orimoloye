# 07 Motion

Purpose: restraint rules for animation.

- Allowed: opacity and transform only; durations `--dur-fast` 150ms, `--dur-base` 250ms; easing `--ease`.
- Purposeful only: hover/focus feedback, menu open/close, subtle fade-up on first view (once, no replay).
- Never: auto-play video or sliders, parallax, scroll-jacking, looping animation, animation that delays reading.
- Respect `prefers-reduced-motion` (globals.css already neutralises it; don't bypass).
- No animation libraries. CSS only.
- Nothing may cause layout shift (CLS ≤0.1).
