# 06 Components

Purpose: spec for each reusable component. Build with tokens only. Each needs: default, hover, focus, disabled, empty and long-content states.

| Component | Spec |
|---|---|
| SiteHeader | Sticky, solid bg, wordmark, nav, CTA button; mobile full-screen menu with focus trap, Esc closes, `aria-expanded` on toggle. |
| Button | `.btn` primary (accent fill, ink text), `.btn--secondary` outline. Min 44px high. Link-styled buttons use `<a>`; actions use `<button>`. |
| Hero | Photo + text per docs/03. Props: image, alt, caption, heading, statement. Missing image shows the TODO placeholder. |
| RoleList | 3 rows: role, body, period (TODO if unknown). |
| InitiativeCard | Image (4:3), title (H3), one-liner, link. Entire card is one link, one focus ring. |
| EventCard | Date block, title, venue, RSVP button. Dates formatted `8 December 2026`, time zone Africa/Lagos. |
| PostCard | Cover, category label, title, date, summary. |
| PhotoFigure | `<figure>` with `<img>` (width/height set, lazy except hero) and `<figcaption class="caption">`. Caption and alt are required fields. |
| GalleryGrid | Responsive grid; click opens lightbox (keyboard, Esc, focus return) or simply links to the image page. Prefer simple page links if lightbox adds >10 KB JS. |
| CTABand | Ink background, short text, accent button, privacy line. |
| RegistrationIntro | Explains what, who, data use, then external-form button (opens new tab with `rel="noopener"` and visible "opens in a new tab"). |
| Prose | Article typography wrapper: 68ch, heading rhythm, lists, blockquote, tables scroll inside their own wrapper. |
| Breadcrumbs | Inner pages; emits BreadcrumbList JSON-LD. |
| Footer | Per docs/03. |
| TodoPlaceholder | Renders `.todo` with text `TODO(content): <what>`; build fails in production if any remain unless `ALLOW_TODO=1` (so nothing ships by accident). |
| CookieNotice | Only if non-essential cookies/analytics are used. Default: cookie-less analytics; if none, no banner. TODO(legal). |
| Forms (contact) | Prefer mailto or external form. Labels visible, errors in text, `aria-describedby`, autocomplete attributes. |

## Don'ts
No carousel, accordion-for-core-content, tabs hiding key info, modals on load, auto-play media, infinite scroll.
