import type { Metadata } from "next";
import Link from "next/link";
import RegistrationIntro from "@/components/ui/RegistrationIntro";
import TodoPlaceholder from "@/components/ui/TodoPlaceholder";

export const metadata: Metadata = {
  title: "Youth Registration",
  description:
    "Register your interest in youth programmes with Hon. Damilare Orimoloye.",
  alternates: { canonical: "/get-involved/youth" },
};

export default function YouthRegistrationPage() {
  const formUrl = process.env.NEXT_PUBLIC_FORM_YOUTH_URL || undefined;

  return (
    <div className="section">
      <div className="container">
        <RegistrationIntro
          heading="Youth registration"
          formUrl={formUrl}
          formButtonLabel="Register on Google Forms"
          intro={
            <>
              <p>
                Register your interest to take part in Keep Fit Lagos, sports programmes and
                youth stakeholder events across Lagos State. The form takes about two minutes.
              </p>
              <p>
                <strong>Who can register:</strong>{" "}
                <TodoPlaceholder
                  type="content"
                  label="Eligibility criteria — ages, residency requirement. Default: 18+ Lagos residents."
                  inline
                />
              </p>
              <p>
                <strong>What happens next:</strong>{" "}
                <TodoPlaceholder
                  type="content"
                  label="How the office uses the registration and expected response time."
                  inline
                />
              </p>
            </>
          }
          privacyNote={
            <p>
              Your details go directly to Hon. Orimoloye&apos;s office via Google Forms and are not
              stored on this site.{" "}
              <Link href="/privacy">Privacy notice</Link>.
            </p>
          }
        />
      </div>
    </div>
  );
}
