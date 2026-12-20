import type { Metadata } from "next";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description: "The vision, mission and priorities of Hon. Damilare Orimoloye.",
  alternates: { canonical: "/vision" },
};

export default function VisionPage() {
  return (
    <article className="section">
      <div className="container">
        <h1>Vision &amp; Mission</h1>
        <TodoPlaceholder
          type="content"
          label="Vision & Mission page — approved statement, 3–4 priorities, quotes. See docs/18 and docs/22."
        />
      </div>
    </article>
  );
}
