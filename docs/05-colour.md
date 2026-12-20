# 05 Colour

Purpose: palette, roles, and computed contrast. Ratios below were **calculated** (WCAG 2.x relative luminance) while building this pack. Palette itself is Assumed pending client approval (TODO(brand)).

## Palette
| Token | Hex | Role |
|---|---|---|
| `--c-ink` | #0B1B2E | Text, dark surfaces |
| `--c-navy` | #14304F | Secondary dark surface |
| `--c-paper` | #F7F4EE | Page background |
| `--c-white` | #FFFFFF | Cards |
| `--c-muted` | #4A5568 | Secondary text on light |
| `--c-muted-on-dark` | #B8C2D0 | Secondary text on ink |
| `--c-accent` | #F26B21 | Button fill only |
| `--c-accent-dark` | #C2410C | Links/text accent on light |
| `--c-border-subtle` | #D9D4C8 | Decorative dividers |
| `--c-border-strong` | #757B85 | Input/control outlines |
| `--c-focus` | #1D4ED8 | Focus ring on light |
| `--c-danger` / `--c-success` | #B42318 / #067647 | Form states |

## Computed contrast
| Pair | Ratio | Verdict |
|---|---|---|
| ink on paper | 15.80 | AAA |
| ink on white | 17.35 | AAA |
| muted on paper | 6.86 | AA |
| muted on white | 7.53 | AAA |
| paper on ink | 15.80 | AAA |
| muted-on-dark on ink | 9.64 | AAA |
| paper on navy | 12.22 | AAA |
| **ink on accent (button)** | **5.70** | AA |
| **white on accent** | **3.04** | **FAILS for normal text. Never use.** |
| white on accent-dark | 5.18 | AA (allowed for dark buttons) |
| accent on ink (as ring/line on dark) | 5.70 | AA |
| accent-dark on paper (link text) | 4.72 | AA (narrow margin; don't lighten) |
| focus on paper / white | 6.10 / 6.70 | pass (≥3 needed) |
| border-strong on paper | 3.88 | passes 3:1 for controls |
| border-subtle on paper | about 1.4 (not computed in pack run) | decorative only |
| danger on paper | 5.99 | AA |
| success on paper | 5.18 | AA |
| ink on navy | 1.29 | FAILS: never put ink text on navy |

An earlier border candidate #8A8F98 scored 2.96 and was rejected for controls.
The hover colour `--btn-bg-hover` (#FF7D3A) was **not** contrast-tested; verify ink text on it ≥4.5:1 or change it.

## Rules
- Never encode meaning by colour alone (errors get text + icon).
- Accent used sparingly: buttons, one underline per section at most.
- No party green/red, no gradients for decoration.
- Dark mode: not at launch (TODO(tech) later). Do not add half-built dark styles.
- Photo overlays: scrim must keep text ≥4.5:1 over the worst part of the real photo; test with the real image.
