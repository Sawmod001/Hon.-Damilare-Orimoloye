/**
 * Static initiative fallbacks — A24 §5 (DRAFT, client to approve).
 *
 * The Sanity project ("todo0001") does not exist yet, so the CMS returns no
 * initiatives. These entries keep /initiatives and its detail pages useful
 * with sourced copy instead of empty states. When the CMS is connected and
 * documents exist, CMS data wins (see initiatives/page.tsx and
 * initiatives/[slug]/page.tsx).
 *
 * Facts and wording: docs/A24-content-bible.md §5; sources S1–S13, S17, S21
 * in data/sources-addendum.csv. No numbers, quotes or dates beyond those.
 */

export interface InitiativeFallback {
  slug: string;
  title: string;
  category: string;
  summary: string;
  /** Paragraphs of body copy (A24 §5.1–§5.4). */
  body: string[];
  /** Visible TODO appended after the body (next date, confirmations…). */
  todo?: string;
  /** Source IDs with links (data/sources-addendum.csv). */
  sources: { id: string; href: string }[];
  seoTitle: string;
  seoDescription: string;
}

export const FALLBACK_INITIATIVES: InitiativeFallback[] = [
  {
    slug: "keep-fit-lagos",
    title: "Keep Fit Lagos",
    category: "Flagship programme",
    summary: "A free monthly workout for all of Lagos.",
    body: [
      "Keep Fit Lagos brings neighbours, friends and families together for a free, instructor-led workout with health checks and wellness information. It began at Mobolaji Johnson Arena, Onikan, in December 2023 and is convened with the Lagos State Sports Commission. On 28 December 2024 it marked its first anniversary with a fiesta. In July 2025 reports described plans to take the programme to more parts of Lagos, beginning with Ikorodu.",
    ],
    todo: "Next session date, time and venue",
    sources: [
      { id: "S1", href: "https://www.thisdaylive.com/index.php/2025/01/04/participants-applaud-keep-fit-lagos-as-convener-marks-one-year-anniversary/" },
      { id: "S2", href: "https://www.thisdaylive.com/2025/07/21/participants-in-keep-fit-lagos-commend-govt-efforts-to-promote-healthy-lifestyle/" },
      { id: "S3", href: "https://www.sports247.ng/lagos-come-together-for-health-fitness-at-novembers-keep-fit-lagos/" },
      { id: "S4", href: "https://www.africasport.net/article/athletics/mobolaji-johnson-arena-set-to-host-keep-fit-lagos-fiesta" },
      { id: "S5", href: "https://www.pulse.ng/news/local/more-residents-troop-to-mobolaji-johnson-arena-for-keep-fit-lagos-exercise/bj06xw2" },
      { id: "S12", href: "https://www.theimpactnewspaper.com/2024/01/16/keep-fit-lagos-will-continue-to-get-bigger-better-lssc/" },
      { id: "S13", href: "https://newsverge.com/2024/09/02/sexagenarians-share-their-experiences-of-keep-fit-lagos/" },
    ],
    seoTitle: "Keep Fit Lagos: Free Monthly Workouts in Lagos",
    seoDescription:
      "A free monthly fitness programme at Mobolaji Johnson Arena, convened with the Lagos State Sports Commission.",
  },
  {
    slug: "flag-football",
    title: "Flag football",
    category: "Sport",
    summary: "Backing a fast-growing sport for young Nigerians.",
    body: [
      "In April 2025 Damilare Orimoloye visited the Showtime Summer Series in Lekki, called flag football more than a sport and pledged to take it to grassroots communities. A few weeks later he welcomed its debut as a demonstration sport at the 22nd National Sports Festival.",
    ],
    todo: "Where to play: list of clubs or pitches, from client",
    sources: [
      { id: "S6", href: "https://www.sports247.ng/this-is-more-than-a-sport-its-a-movement-gov-sanwo-olus-ssa-on-sports-honourable-damilare-orimoloye-hails-showtime-flag-football" },
      { id: "S7", href: "https://www.sports247.ng/flag-football-makes-national-sports-festival-debut-lagos-governors-aide-applauds-milestone" },
    ],
    seoTitle: "Flag football | Damilare Orimoloye",
    seoDescription:
      "Backing flag football for young Nigerians, from the Showtime Summer Series in Lekki to a National Sports Festival debut.",
  },
  {
    slug: "sports-fiesta",
    title: "Sports Fiesta",
    category: "Sport",
    summary: "Basketball and chess, side by side.",
    body: [
      "In late December 2025, the Sports Fiesta at Mobolaji Johnson Sports Centre, Rowe Park, Yaba, brought together basketball and chess with the Office of the Sustainable Development Goals. Speaking at the closing, Damilare Orimoloye said it promotes inclusion and community spirit, and announced plans to take the fiesta to the IBILE divisions in 2026.",
    ],
    todo: "Office to confirm the Sports Fiesta details before publication",
    sources: [
      { id: "S17", href: "https://ekohotnews.com/lagos-hosts-2025-sports-fiesta-to-promote-grassroots-sports-gender-balance/" },
    ],
    seoTitle: "Sports Fiesta | Damilare Orimoloye",
    seoDescription:
      "Basketball and chess side by side at the Sports Fiesta, Rowe Park, Yaba.",
  },
  {
    slug: "supporting-local-football",
    title: "Supporting local football",
    category: "Sport",
    summary: "Standing behind Lagos clubs.",
    body: [
      "In December 2023 he pledged state support for Lagos football clubs, including physiotherapists and extra trainers when clubs compete, and help with administration. In July 2024 he visited newly promoted NPFL club Ikorodu City at its training ground with training equipment and a pledge of support.",
    ],
    todo: "Plans only — do not state a cash amount or a delivery claim",
    sources: [
      { id: "S21", href: "https://lagosmetropolitan.com/2023/12/30/lagos-state-government-pledges-solid-backing-for-local-football-clubs/" },
      { id: "S8", href: "https://www.sports247.ng/orimoloye-visits-newly-promoted-npfl-team-ikorodu-city/" },
    ],
    seoTitle: "Supporting local football | Damilare Orimoloye",
    seoDescription:
      "Pledged support for Lagos football clubs and a visit to NPFL club Ikorodu City.",
  },
];

export function getFallbackInitiative(slug: string): InitiativeFallback | null {
  return FALLBACK_INITIATIVES.find((i) => i.slug === slug) ?? null;
}
