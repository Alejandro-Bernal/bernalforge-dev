import type { Metadata } from "next";
import { Container, PageHeader } from "@/components/Container";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Privacy", description: "How Bernalforge handles contact form submissions." };

// [Placeholder] Plain-language draft. Review it against your own legal needs before launch.
const sections: Array<{ title: string; body: string[] }> = [
  {
    title: "What we collect",
    body: [
      "When you use the contact form we receive the details you enter: name, email, phone, company (optional), subject and a short note.",
      "Your IP address is held briefly in server memory for rate limiting to block spam. It is not stored in a database.",
    ],
  },
  {
    title: "How it is used",
    body: [
      "Your message is delivered to our inbox by email (through the Resend email service) so we can reply to you. That is the only purpose.",
      "We do not sell your information, share it for advertising, or add you to a mailing list.",
    ],
  },
  {
    title: "Cookies and tracking",
    body: [
      "This site does not use analytics or advertising cookies. Your light or dark theme choice is saved in your browser's local storage and never leaves your device.",
      "The Forge Console demo runs entirely in your browser and sends nothing to any AI provider.",
    ],
  },
  {
    title: "Retention and your choices",
    body: [
      "Inquiry emails are kept only as long as needed to respond and manage a potential project.",
      "To ask for a copy or deletion of your message, reach out through the contact form and mention your request.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Privacy" title="Privacy policy" body={"How " + site.name + " handles what you send through the contact form. Short and plain."} />
      <Container className="py-16">
        <div className="max-w-2xl space-y-10">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display text-xl font-semibold text-text">{s.title}</h2>
              <div className="mt-3 space-y-3 leading-relaxed text-text-muted">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
          <p className="font-mono text-xs text-text-muted">Last updated: December 12, 2026</p>
        </div>
      </Container>
    </>
  );
}
