import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ScrollProgress from "@/components/ui/ScrollProgress";

/**
 * (site) route group layout.
 * Wraps all public pages with the header + footer.
 * The /studio route lives outside this group and gets no site chrome.
 */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Skip link must be the FIRST interactive element in tab order */}
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      {/* Gold reading-progress bar (ui/ScrollProgress) — aria-hidden */}
      <ScrollProgress />
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
