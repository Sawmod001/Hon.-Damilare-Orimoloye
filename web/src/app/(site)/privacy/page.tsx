import type { Metadata } from "next";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";

export const metadata: Metadata = {
  title: "Privacy notice",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="section">
      <div className="container prose">
        <h1>Privacy notice</h1>
        <TodoPlaceholder
          type="legal"
          label="Full privacy notice — data controller, lawful basis, data collected, retention, rights, contact. Must be drafted by a qualified Nigerian lawyer. See docs/12 items 5–7."
        />
      </div>
    </article>
  );
}
