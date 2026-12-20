import type { Metadata } from "next";
import Link from "next/link";
import RegistrationIntro from "@/components/ui/RegistrationIntro";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Volunteer your time and skills with Hon. Damilare Orimoloye's programmes.",
  alternates: { canonical: "/get-involved/volunteer" },
};

export default function VolunteerPage() {
  const formUrl = process.env.NEXT_PUBLIC_FORM_VOLUNTEER_URL || undefined;

  return (
    <div className="section">
      <div className="container">
        <RegistrationIntro
          heading="Volunteer"
          formUrl={formUrl}
          formButtonLabel="Sign up to volunteer"
          intro={
            <>
              <p>
                <TodoPlaceholder
                  type="content"
                  label="Why volunteer — what you will be part of and why it matters. See docs/19."
                  inline
                />
              </p>
              <p>
                <strong>Areas:</strong> Event support · Fitness and sports activations ·
                Media and photography · Community outreach · Logistics.
                <br />
                <em>(Proposed — client to confirm, see docs/19.)</em>
              </p>
              <p>
                <strong>How it works:</strong>{" "}
                <TodoPlaceholder
                  type="content"
                  label="Sign-up → briefing → assignment process. See docs/19."
                  inline
                />
              </p>
            </>
          }
          privacyNote={
            <p>
              Your details go directly to Hon. Orimoloye&apos;s office via Google Forms and are not
              stored on this site.{" "}
              <Link href="/privacy">Privacy notice</Link>.{" "}
              <TodoPlaceholder
                type="legal"
                label="Safeguarding note for volunteer activities involving under-18s. See docs/19."
                inline
              />
            </p>
          }
        />
      </div>
    </div>
  );
}
