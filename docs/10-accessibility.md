# 10 Accessibility (target WCAG 2.2 AA)

Purpose: checklist the build must pass.

- Semantic landmarks: header, nav, main, footer; one H1; logical heading order.
- Skip link first in tab order (`.skip-link`).
- Keyboard: every control reachable and operable; visible focus (3px ring, `--focus-ring`, 3:1+ against adjacent); no keyboard traps except the menu dialog, which closes with Esc and returns focus.
- Targets ≥44×44px (WCAG 2.2 minimum is 24px; we exceed it).
- Contrast per docs/05; no information by colour alone.
- Images: meaningful alt, empty alt for decorative; captions are real `<figcaption>`.
- Forms: visible labels, error text associated, `autocomplete`, no placeholder-as-label.
- Links: descriptive text; external/new-tab links say so.
- Text resizes to 200% without loss; reflow at 320px width; line spacing overrides don't break layout.
- Motion: `prefers-reduced-motion` respected; no flashing.
- Language attribute set; Yoruba names marked with `lang="yo"` when whole phrases appear.
- Dates in text form (not only numeric).
- Test: axe or Lighthouse automated pass **plus** a manual keyboard pass **plus** one screen reader pass (NVDA or VoiceOver). Automated tools find only part of the problems; record what was manually tested.
