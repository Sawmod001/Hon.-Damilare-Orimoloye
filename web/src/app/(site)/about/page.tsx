import type { Metadata } from "next";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Hon. Damilare Orimoloye — youth leader and sports advocate in Lagos.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <article className="section">
      <div className="container">
        <h1>About Damilare Orimoloye</h1>
        <TodoPlaceholder
          type="content"
          label="Full About page content — biography, roles table, timeline, philosophy. See docs/22."
        />
      </div>
    </article>
  );
}
