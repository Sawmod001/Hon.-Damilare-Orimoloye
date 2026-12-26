import type { Metadata } from "next";
import { connection } from "next/server";
import { fontDisplay, fontUI } from "@/lib/fonts";
import SmoothScroll from "@/components/layout/SmoothScroll";
import "@/styles/globals.css";

/**
 * Root layout — applies to every route.
 * Sets lang="en-NG", injects fonts as CSS variables, wires global styles.
 * Per-page metadata is defined in each page.tsx via the Metadata export.
 */
export const metadata: Metadata = {
  // Fallback title template — pages override the title field.
  title: {
    template: "%s · Damilare Orimoloye",
    default: "Damilare Orimoloye — Youth Leader & Sports Advocate, Lagos",
  },
  description:
    "Hon. Damilare Orimoloye: youth leader and sports advocate in Lagos. Keep Fit Lagos, youth programmes, news and events.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.damilareorimoloye.com"
  ),
  robots: {
    // Production: indexable. Staging/preview: noindex (set via ALLOW_TODO env flag
    // or Vercel environment variable ROBOTS_NOINDEX=1).
    index: process.env.ROBOTS_NOINDEX !== "1",
    follow: process.env.ROBOTS_NOINDEX !== "1",
  },
  // Open Graph defaults — pages override with their own images/titles.
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Damilare Orimoloye",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Nonce-based CSP requires dynamic rendering: nonces are attached while the
  // page renders, and static pages are built before any request exists.
  // See node_modules/next/dist/docs/app/guides/content-security-policy.md.
  await connection();

  return (
    <html
      lang="en-NG"
      className={[fontDisplay.variable, fontUI.variable].join(" ")}
    >
      <head>
        {/*
          next/font injects <link rel="preload"> automatically for fonts
          marked preload: true. No manual preload tags needed here.
          HSTS and CSP headers are set in src/proxy.ts (nonce-based CSP)
          and next.config.ts (static headers).
        */}
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
