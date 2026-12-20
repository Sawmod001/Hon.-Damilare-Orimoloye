# 15 Gap register

Purpose: honest list of what was NOT verified when this pack was written. Anyone relying on the pack should read this.

| Gap | Impact | How to close |
|---|---|---|
| Client brief sections 8-12 still not received (sections 1-7 received in v2; the Phase 4-6 tail came earlier) | Possible missed requirements | Ask SAWMOD for the rest; reconcile |
| Benchmark teardown incomplete: few sites were opened; several (e.g. femigbajabiamila.com, ocasiocortez.com) known by name only | Layout decisions rest on a thin sample | Open 8-10 sites (Nigerian + global); record font, layout, spacing, hero, what to copy/avoid |
| Fonts: licences, current file sizes, Yoruba glyph coverage unchecked | May need to swap family | Test string in docs/04; check licence on font host |
| Tool/library versions, CMS pricing, hosting limits not checked | Cost/compat surprises | Verify on day one; record in CHANGELOG |
| Nigeria Data Protection Act, Electoral Act/INEC rules not read | Legal risk | Counsel review (docs/12) |
| Biography: education, career, awards, hometown not found | Thin About page | Client supplies |
| Identity: many unrelated people named Damilare; match based on role-bearing articles | Wrong person risk | Client confirms |
| Reported items (docs/01) came from snippets, not fully opened pages | Possible errors | Re-verify before publishing any as copy |
| LinkedIn page blocked | Unverified skills line | Client supplies own text |
| Style tile and tokens are untested on real devices; contrast was computed, not visually reviewed on a calibrated screen | Visual issues | Device test at phase 1 gate |
| No keyword-volume or competitor SEO data | SEO phrases are Assumed | Check Search Console after launch |
| No real photo, so hero scrim and caption legibility untested | Contrast on photo | Test with the supplied image |
| Palette hover colour untested for contrast | Possible AA failure on hover | Compute/adjust |
| Current government title unconfirmed (newest sources show only APC Youth Leader) | Hero could carry a wrong title | Client confirms in writing |
| Education / "psychologist, Ph.D. in view" not found in any source | About page cannot state it | Client supplies institution, degree, year |
| Official social accounts and website not found | Footer/schema `sameAs` empty | Team supplies handles |
| Sports Fiesta (Rowe Park, Jan 2026) and Lagos Gist video known from snippets only | Not launch-ready | Open and verify |
| ThisDay article dates: page labels are relative and inconsistent | Date risk | Use event dates in text; confirm with client |
| Attendance figures for Keep Fit Lagos: none published ("hundreds"/"thousands" in different outlets) | No stats allowed | Ask office |
| CMS and Vercel pricing/limits could not be opened | Cost assumptions unverified | Check before choosing (docs/20) |
| No photos collected by design | Hero blocked until supplied | docs/21 |
| Research is public web only, 7 searches + 12 pages in v2; no Nigerian newspaper archives, no Lagos State official site, no social platforms were checked | There may be more public info | Second pass once team replies |
