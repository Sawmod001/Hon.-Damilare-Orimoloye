# 11 Performance

Purpose: budgets and tactics. Many visitors will be on mid-range Android phones and variable mobile data; mobile performance is the primary test.

## Targets (mobile, production build)
LCP ≤2.5 s · INP ≤200 ms · CLS ≤0.1 · TTFB reasonable via CDN.
Budgets: JS <150 KB (compressed) per page · hero image <200 KB · fonts <100 KB · total page weight under 1.5 MB on Home.
Lighthouse mobile: Performance ≥90, A11y ≥95, SEO ≥95, Best Practices ≥95 (record real numbers; Lighthouse is lab data, not field data).

## Tactics
- Server components by default; client JS only for menu, gallery lightbox (if any), forms.
- Framework image component; AVIF/WebP; correct `sizes`; width/height always set.
- Hero preloaded; below-fold lazy.
- Self-host fonts, subset, preload two files max.
- No third-party scripts at launch except privacy-friendly analytics (async, deferred).
- Cache headers: static assets immutable; pages ISR/revalidate on CMS publish (webhook).
- Compress and strip EXIF from uploads at the CMS/pipeline.
- Avoid layout shift: reserve image/embed space; fallback font metrics.
- Test throttled "Slow 4G" + 4x CPU slowdown.
