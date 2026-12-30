import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy policy", robots: { index: false } };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      sections={[
        { heading: "What we collect", text: "The name, email address and project details you enter in our forms, and your email address if you join the newsletter." },
        { heading: "Why we collect it", text: "To answer your enquiry, prepare a quote and send the newsletter you asked for." },
        { heading: "Who can see it", text: "Our team, and the email provider that delivers form messages to us." },
        { heading: "Your choices", text: "You can ask us to show, correct or delete your details at any time through the contact page." },
      ]}
    />
  );
}
