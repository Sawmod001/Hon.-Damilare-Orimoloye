import type { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";

export const metadata: Metadata = {
  title: "Cookie notice",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <article className="section">
      <Breadcrumbs path="/cookies" name="Cookie notice" />
      <div className="container prose">
        <h1>Cookie notice</h1>
        <p>
          This site uses cookie-less analytics where possible. If you have questions about
          how your data is used, see the{" "}
          <a href="/privacy">privacy notice</a>.
        </p>
        <TodoPlaceholder
          type="legal"
          label="Full cookie notice — which cookies (if any) are set, purpose, how to opt out. Confirm analytics choice first. See docs/12 item 7."
        />
      </div>
    </article>
  );
}
