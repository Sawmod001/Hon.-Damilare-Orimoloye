/**
 * /achievements — UNLISTED. noindex. Not in the main nav.
 * Per docs/18: not launched until ≥5 verified, dated entries exist.
 * This route exists in the codebase but is hidden from search engines
 * and from the site navigation.
 */

import type { Metadata } from "next";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Achievements",
  // noindex until ready (also enforced in robots.txt for /achievements path)
  robots: { index: false, follow: false },
};

export default function AchievementsPage() {
  return (
    <article className="section">
      <Reveal className="container prose">
        <h1>Achievements</h1>
        <p className="muted">
          This page will be published once at least five verified, dated achievement entries
          are ready. It is currently unlisted.
        </p>
        <TodoPlaceholder
          type="content"
          label="Achievements page — requires ≥5 verified entries with source and date in CMS highlight schema. See docs/18."
        />
      </Reveal>
    </article>
  );
}
