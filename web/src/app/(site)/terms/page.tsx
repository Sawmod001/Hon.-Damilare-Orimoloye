import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";

export const metadata: Metadata = {
  title: "Terms of use",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="section">
      <Breadcrumbs path="/terms" name="Terms of use" />
      <div className="container prose">
        <h1>Terms of use</h1>
        <TodoPlaceholder
          type="legal"
          label="Terms of use — including external links disclaimer. Must be drafted by a qualified Nigerian lawyer. See docs/12 item 13."
        />
      </div>
    </article>
  );
}
