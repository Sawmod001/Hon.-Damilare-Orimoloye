import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import RegistrationIntro from "@/components/ui/RegistrationIntro";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Youth registration — A24 §7 (DRAFT, client to approve).
 * Data goes straight to the client's Google account; nothing is stored here.
 */

export const metadata: Metadata = {
  title: "Youth Registration",
  description:
    "Tell us who you are and what you enjoy — free sessions, sports and events near you in Lagos.",
  alternates: { canonical: "/get-involved/youth" },
};

export default function YouthRegistrationPage() {
  const formUrl = process.env.NEXT_PUBLIC_FORM_YOUTH_URL || undefined;

  return (
    <div className="section">
      <Breadcrumbs path="/get-involved/youth" name="Youth registration" />
      <div className="container">
        <Reveal>
          <RegistrationIntro
            heading="Join the movement"
            formUrl={formUrl}
            formButtonLabel="Open the registration form"
            intro={
              <>
                <p>
                  Tell us who you are and what you enjoy. We will tell you about
                  free sessions, sports and events near you.
                </p>
                <p>
                  <strong>Who:</strong> Young people aged 18 and over in Lagos{" "}
                  <TodoPlaceholder
                    type="content"
                    label="Confirm the age and residency line (A24 §7)"
                    inline
                  />
                  .
                </p>
                <p>
                  <strong>What happens next:</strong> The team reviews each
                  response and contacts you about upcoming activities{" "}
                  <TodoPlaceholder
                    type="content"
                    label="Response time, from the office"
                    inline
                  />
                  .
                </p>
                <p>
                  <strong>Is it free?</strong> Sessions such as Keep Fit Lagos are
                  free{" "}
                  <TodoPlaceholder
                    type="content"
                    label="Confirm whether every session is free"
                    inline
                  />
                  .
                </p>
                <p>
                  <strong>I&apos;m outside Lagos:</strong>{" "}
                  <TodoPlaceholder
                    type="content"
                    label="Answer for people outside Lagos (A24 §7)"
                    inline
                  />
                </p>
                <p>
                  <strong>How do I remove my details?</strong> Email{" "}
                  <TodoPlaceholder
                    type="content"
                    label="Office email address for data removal requests"
                    inline
                  />
                  .
                </p>
              </>
            }
            privacyNote={
              <p>
                We only collect what we need to contact you. Your details are
                kept in a secure Google account managed by the office and are not
                used for advertising. Read the{" "}
                <Link href="/privacy">Privacy notice</Link>{" "}
                <TodoPlaceholder
                  type="legal"
                  label="Privacy notice wording for Google Forms sign-ups (A24 §7)"
                  inline
                />
                .
              </p>
            }
          />
        </Reveal>
      </div>
    </div>
  );
}
