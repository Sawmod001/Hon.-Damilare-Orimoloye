# A05 Colour

> SUPERSEDES docs/05-colour.md for the v3 direction (navy + gold; orange removed). Contrast ratios here were calculated. If both exist, follow this one.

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
| `--c-accent` | #D4A35A | Gold. Button fill (ink text) and gold text on ink/navy only |
| `--c-accent-dark` | #7A4E0F | Dark gold for links/text on paper |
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
| **ink on gold (button)** | **7.59** | AAA |
| **gold on paper (as text)** | **2.08** | **FAILS. Never use gold text on light backgrounds.** |
| gold on ink / on navy | 7.59 / 5.87 | AA+ |
| ink on hover gold #E0B574 | 9.11 | AAA |
| dark gold #7A4E0F on paper / white | 6.54 / 5.91 | AA (link text) |
| focus on paper / white | 6.10 / 6.70 | pass (≥3 needed) |
| border-strong on paper | 3.88 | passes 3:1 for controls |
| border-subtle on paper | about 1.4 (not computed in pack run) | decorative only |
| danger on paper | 5.99 | AA |
| success on paper | 5.18 | AA |
| ink on navy | 1.29 | FAILS: never put ink text on navy |

An earlier border candidate #8A8F98 scored 2.96 and was rejected for controls.
v3 note: palette changed from orange to gold after the client preferred the reference hero (A23). Gold ratios above were calculated in v3. Orange values from v1/v2 no longer apply.

## Rules
- Never encode meaning by colour alone (errors get text + icon).
- Gold used sparingly: buttons, the hero label, thin rules, icon outlines on dark.
- No party green/red, no gradients for decoration.
- Dark mode: not at launch (TODO(tech) later). Do not add half-built dark styles.
- Photo overlays: scrim must keep text ≥4.5:1 over the worst part of the real photo; test with the real image.
