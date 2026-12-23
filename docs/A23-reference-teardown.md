# A23 Reference teardown: ayoolawande.com

Purpose: what we learned from the reference site the client likes, what we adopt, what we improve, and what we must not copy. Reviewed 21 Dec 2026 from the page text (WebFetch) and a screenshot supplied by the client. **Limits:** I could not open the site's CSS or source (the shell is blocked from that host), so fonts and colours below are read from the screenshot and are **Assumed**. I could not see its mobile layout; the client says it is very good, so test it on a phone and give us screenshots.

## What it is
A personal site for a Nigerian public official, built on the **Sapphital** site builder (footer: "Created by SiteCliq | Powered by Sapphital"; images served from a Sapphital host). Not a custom framework build. Our build is more capable (Next.js, CMS, SEO schema), so we copy the *design thinking*, not the technology.

## Structure (in order)
1. Hero: gold uppercase title label · huge serif headline · quote · "Learn more"
2. "A Legacy in Frames" photo strip with caption
3. About: label, headline "A Life Defined by Resilience and Passion", 3 short paragraphs
4. Flagship programme feature (NiYA): "From Skills to Startups"
5. Career: "Impactful Career", 3 role cards
6. **In the News:** about 25 cards, each links OUT to a newspaper, government or social post
7. "Ayo's Desk": 3 blog teasers
8. Footer
Menu: About · Portfolio · Politics · Gallery · Blog; three social icons at right.

## What makes the hero work (from the screenshot)
- **Dark navy, lightly textured background** (looks like a painted or paper texture, not flat colour). Depth without a photo behind text.
- **The portrait is a cut-out placed on the right, anchored to the bottom edge and cropped at the chest**, so he seems to stand inside the page. The background of the photo is removed, so no rectangle edge shows.
- **Text on the left, on the dark area only.** The face is never covered. Left and right are two clear zones.
- **Three-tier type:** small gold uppercase label (the title) → very large serif headline in small-caps style, 3-4 lines → supporting line and quote.
- **Gold on navy**, white text. Only one accent colour.
- A signature-style script logo top left, thin gold-outlined square social icons top right. Quiet nav in a light geometric sans.
- Headline is **about the audience and the outcome** ("Empowering the Youth for a Brighter Future"), with the person's title only in the small label above. This is what the client means by "more youth, less title".

## Other good ideas to adopt
- Benefit-led headlines on every section ("From Skills to Startups"), not labels like "Programmes".
- A **flagship feature block** for the one programme that defines him (ours: Keep Fit Lagos).
- "In the News" as a wall of **links out** to press. This fits our rule of not copying articles, and we already have a verified source list (data/sources-addendum.csv).
- A blog called "Desk" gives personality. Ours: "From the Office".
- Short paragraphs, plain words.

## What to improve (their weaknesses we saw)
- Many repeated "Learn more" buttons with no hint of destination. Ours: specific labels ("See Keep Fit Lagos").
- The news wall repeats an item and uses "Illustration" placeholders. Ours: curated, deduplicated, with outlet name and date on every card, max 9 on Home with "See all".
- "Image placeholder" sections visible on a live page. Ours: nothing ships with a placeholder (production build fails on TODOs).
- Social icons have no readable labels (accessibility). Ours: visible names or `aria-label`.
- Header and footer navigation appear twice in the markup (mobile and desktop duplicates). Ours: one nav, responsive.
- Light-only, no structured data detected. Ours: schema, metadata, performance budgets.

## What we must NOT copy
Copy text, headlines wording beyond the general pattern, the logo or signature style, photos, layout assets, or the "Legacy in Frames" name. Our version is original in wording, imagery and details.

## Our hero spec (summary; details in A25)
Navy textured background + gold label + large serif headline left + cut-out portrait right bottom-anchored. Needs a real photo shot against a plain background or professionally cut out (licensed original, A21). Mobile: portrait first, cropped at chest, fading into the navy; text below.

## Test list for the client to do on the reference
Open it on a phone and send screenshots: top of Home at 390 px wide, the news cards, the menu open. Tell us what you like (the crop? the spacing? the text size?) so we can match it.
