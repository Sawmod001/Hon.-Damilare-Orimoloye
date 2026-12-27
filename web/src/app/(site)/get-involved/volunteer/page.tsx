import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import RegistrationIntro from "@/components/ui/RegistrationIntro";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Volunteer page — A24 §7 (DRAFT, client to approve).
 * Ways and process are proposals until the office confirms them.
 */

export const metadata: Metadata = {
  title: "Volunteer",
  description:
    "Help run sessions, events and outreach — lend your hands with Damilare Orimoloye's programmes.",
  alternates: { canonical: "/get-involved/volunteer" },
};

const WAYS = [
  "Event support",
  "Fitness and sports sessions",
  "Photography and video",
  "Social media",
  "Community outreach",
  "Logistics",
];

export default function VolunteerPage() {
  const formUrl = process.env.NEXT_PUBLIC_FORM_VOLUNTEER_URL || undefined;

  return (
    <div className="section">
      <Breadcrumbs path="/get-involved/volunteer" name="Volunteer" />
      <div className="container">
        <Reveal>
          <RegistrationIntro
            heading="Lend your hands"
            formUrl={formUrl}
            formButtonLabel="Open the volunteer form"
            intro={
              <>
                <p>
                  Great sessions need people. Help us set up, welcome
                  participants, capture the moment or spread the word.
                </p>
                <p>
                  <strong>Ways to help:</strong>{" "}
                  {WAYS.map((way, i) => (
                    <span key={way}>
                      {i > 0 && " · "}
                      {way}
                    </span>
                  ))}{" "}
                  <TodoPlaceholder
                    type="content"
                    label="Confirm the list of ways to help (A24 §7, proposal)"
                    inline
                  />
                </p>
                <p>
                  <strong>How it works:</strong> 1. Fill the form. 2. We contact
                  you. 3. You get a role and a short briefing{" "}
                  <TodoPlaceholder
                    type="content"
                    label="Confirm the three-step process and briefing"
                    inline
                  />
                  .
                </p>
              </>
            }
            privacyNote={
              <p>
                Your details go directly to the office via Google Forms and are
                not stored on this site.{" "}
                <Link href="/privacy">Privacy notice</Link>.{" "}
                <TodoPlaceholder
                  type="legal"
                  label="Safeguarding note for volunteer activities (A24 §7)"
                  inline
                />
              </p>
            }
          />
        </Reveal>
      </div>
    </div>
  );
}
