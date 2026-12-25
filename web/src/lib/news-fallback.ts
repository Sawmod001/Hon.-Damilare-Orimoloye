/**
 * Static news fallbacks — press reports while the CMS has no posts.
 *
 * The Sanity project ("todo0001") does not exist yet, so the CMS returns no
 * news posts. These entries keep /news and its detail pages useful with
 * sourced, paraphrased coverage instead of empty states. When the CMS is
 * connected and documents exist, CMS data wins (see news/page.tsx and
 * news/[slug]/page.tsx).
 *
 * Facts and wording: data/sources-addendum.csv (S1, S2, S3, S6, S7, S8, S17,
 * S21) and docs/A24-content-bible.md. Titles are the press headlines as
 * published; bodies are neutral paraphrases in our own words with the outlet
 * attributed. No numbers, quotes or dates beyond the register.
 */

export interface NewsFallbackPost {
  slug: string;
  title: string;
  /** CMS post category: Youth | Sports | Community | Statements | Media. */
  category: string;
  /** ISO 8601 with the Africa/Lagos offset (+01:00). */
  publishedAt: string;
  summary: string;
  /** Paragraphs of body copy, each attributed to the outlet. */
  body: string[];
  /** Source IDs with links (data/sources-addendum.csv). */
  sources: { id: string; href: string }[];
  seoTitle: string;
  seoDescription: string;
}

/** Newest first, the order /news and the home section show. */
export const FALLBACK_POSTS: NewsFallbackPost[] = [
  {
    slug: "2025-sports-fiesta",
    title:
      "Lagos Hosts 2025 Sports Fiesta to Promote Grassroots Sports Gender Balance",
    category: "Youth",
    publishedAt: "2025-12-28T00:00:00+01:00",
    summary:
      "Eko Hot News reports on the 2025 Sports Fiesta in Lagos and its focus on grassroots sport and gender balance.",
    body: [
      "Eko Hot News reports that Lagos hosted the 2025 Sports Fiesta, with grassroots sport and gender balance at the centre of the event.",
      "The article covers the fiesta's focus on grassroots participation and on balancing who takes part.",
      "The report also describes plans to extend the fiesta across the IBILE divisions in 2026.",
    ],
    sources: [
      {
        id: "S17",
        href: "https://ekohotnews.com/lagos-hosts-2025-sports-fiesta-to-promote-grassroots-sports-gender-balance/",
      },
    ],
    seoTitle: "2025 Sports Fiesta in Lagos",
    seoDescription:
      "Eko Hot News reports on the 2025 Sports Fiesta in Lagos, promoting grassroots sport and gender balance.",
  },
  {
    slug: "keep-fit-lagos-expansion",
    title:
      "Participants in 'Keep Fit Lagos' Commend Govt Efforts to Promote Healthy Lifestyle",
    category: "Community",
    publishedAt: "2025-07-21T00:00:00+01:00",
    summary:
      "ThisDay reports participants commending government efforts to promote a healthy lifestyle through Keep Fit Lagos.",
    body: [
      "According to ThisDay, participants in Keep Fit Lagos commended government efforts to promote a healthy lifestyle.",
      "The report also describes plans to take the free monthly workout to more parts of Lagos.",
    ],
    sources: [
      {
        id: "S2",
        href: "https://www.thisdaylive.com/2025/07/21/participants-in-keep-fit-lagos-commend-govt-efforts-to-promote-healthy-lifestyle/",
      },
    ],
    seoTitle: "Keep Fit Lagos Expansion Plans",
    seoDescription:
      "ThisDay reports participants commending efforts to promote a healthy lifestyle through Keep Fit Lagos, with plans to extend the programme.",
  },
  {
    slug: "flag-football-national-sports-festival",
    title:
      "Flag Football Makes National Sports Festival Debut - Lagos Governor's Aide Applauds Milestone",
    category: "Sports",
    publishedAt: "2025-05-02T00:00:00+01:00",
    summary:
      "Sports247 reports on flag football's debut at the National Sports Festival and the praise that followed.",
    body: [
      "Sports247 reports that flag football made its debut at the National Sports Festival.",
      "The report covers the sport's first appearance at the national event and the reaction it drew from Lagos.",
    ],
    sources: [
      {
        id: "S7",
        href: "https://www.sports247.ng/flag-football-makes-national-sports-festival-debut-lagos-governors-aide-applauds-milestone",
      },
    ],
    seoTitle: "Flag Football Festival Debut",
    seoDescription:
      "Sports247 reports on flag football's debut at the National Sports Festival and praise from Lagos.",
  },
  {
    slug: "showtime-flag-football-hailed",
    title:
      "This Is More Than a Sport, It's a Movement: Gov. Sanwo-Olu's SSA on Sports hails Showtime Flag Football",
    category: "Statements",
    publishedAt: "2025-04-07T00:00:00+01:00",
    summary:
      "Sports247 reports that Damilare Orimoloye hailed Showtime flag football at the Showtime Summer Series in Lekki.",
    body: [
      "Sports247 reports that Damilare Orimoloye hailed Showtime flag football during the Showtime Summer Series in Lekki.",
      "The article covers his praise for the sport and his backing to take it to grassroots communities.",
    ],
    sources: [
      {
        id: "S6",
        href: "https://www.sports247.ng/this-is-more-than-a-sport-its-a-movement-gov-sanwo-olus-ssa-on-sports-honourable-damilare-orimoloye-hails-showtime-flag-football",
      },
    ],
    seoTitle: "Showtime Flag Football Hailed",
    seoDescription:
      "Sports247 reports Damilare Orimoloye hailing Showtime flag football at the summer series in Lekki.",
  },
  {
    slug: "keep-fit-lagos-one-year",
    title:
      "Participants Applaud 'Keep Fit Lagos' as Convener Marks One-Year Anniversary",
    category: "Sports",
    publishedAt: "2025-01-04T00:00:00+01:00",
    summary:
      "ThisDay reports participants applauding Keep Fit Lagos as the programme marked one year.",
    body: [
      "According to ThisDay, participants in Keep Fit Lagos applauded the programme as its convener marked one year.",
      "The article reports on the anniversary of the free monthly fitness programme held in Lagos.",
    ],
    sources: [
      {
        id: "S1",
        href: "https://www.thisdaylive.com/index.php/2025/01/04/participants-applaud-keep-fit-lagos-as-convener-marks-one-year-anniversary/",
      },
    ],
    seoTitle: "Keep Fit Lagos One-Year Anniversary",
    seoDescription:
      "ThisDay reports participants applauding Keep Fit Lagos as the free monthly programme marked its first anniversary.",
  },
  {
    slug: "keep-fit-lagos-november",
    title: "Lagos Come Together For Health Fitness At November's Keep Fit Lagos",
    category: "Sports",
    publishedAt: "2024-11-20T00:00:00+01:00",
    summary:
      "Sports247 reports on the November edition of Keep Fit Lagos, where residents came together for health and fitness.",
    body: [
      "Sports247 reports that residents came together for health and fitness at the November edition of Keep Fit Lagos.",
      "The article covers one of the regular sessions of the free monthly fitness programme.",
    ],
    sources: [
      {
        id: "S3",
        href: "https://www.sports247.ng/lagos-come-together-for-health-fitness-at-novembers-keep-fit-lagos/",
      },
    ],
    seoTitle: "November's Keep Fit Lagos",
    seoDescription:
      "Sports247 reports on the November edition of Keep Fit Lagos, the free monthly fitness programme in Lagos.",
  },
  {
    slug: "ikorodu-city-visit",
    title: "Orimoloye Visits Newly Promoted NPFL Team Ikorodu City",
    category: "Sports",
    publishedAt: "2024-07-20T00:00:00+01:00",
    summary:
      "Sports247 reports on Damilare Orimoloye's visit to newly promoted NPFL club Ikorodu City.",
    body: [
      "Sports247 reports that Damilare Orimoloye visited newly promoted NPFL club Ikorodu City.",
      "The article covers the visit following the club's promotion to the NPFL.",
    ],
    sources: [
      {
        id: "S8",
        href: "https://www.sports247.ng/orimoloye-visits-newly-promoted-npfl-team-ikorodu-city/",
      },
    ],
    seoTitle: "Ikorodu City Visit",
    seoDescription:
      "Sports247 reports on Damilare Orimoloye's visit to newly promoted NPFL club Ikorodu City.",
  },
  {
    slug: "support-for-lagos-clubs",
    title: "Lagos State Government pledges solid backing for local football clubs",
    category: "Statements",
    publishedAt: "2023-12-30T00:00:00+01:00",
    summary:
      "Lagos Metropolitan reports a pledge of solid backing for local football clubs in Lagos.",
    body: [
      "Lagos Metropolitan reports a pledge of solid backing for local football clubs in Lagos.",
      "The interview describes planned support for the clubs, including physiotherapists and extra trainers when they compete.",
    ],
    sources: [
      {
        id: "S21",
        href: "https://lagosmetropolitan.com/2023/12/30/lagos-state-government-pledges-solid-backing-for-local-football-clubs/",
      },
    ],
    seoTitle: "Support for Lagos Football Clubs",
    seoDescription:
      "Lagos Metropolitan reports a December 2023 pledge of state backing for local football clubs in Lagos.",
  },
];

export function getFallbackPost(slug: string): NewsFallbackPost | null {
  return FALLBACK_POSTS.find((p) => p.slug === slug) ?? null;
}
