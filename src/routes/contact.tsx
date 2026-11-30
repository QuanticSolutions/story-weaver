import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/awh/ContactSection";
import { CtaBand, FaqSection, Reviews, Roadmap } from "@/components/awh/Sections";
import { HOME_FAQS } from "@/components/awh/data";
import { pageMeta } from "@/components/awh/meta";

export const Route = createFileRoute("/contact")({
  head: () =>
    pageMeta(
      "/contact",
      "Contact a Publishing Consultant | American Writers Hub",
      "Talk to a real publishing consultant. Tell us about your book and get a plan and fixed quote within 24 hours.",
    ),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <ContactSection
        headingLevel="h1"
        title="Let's talk about your book"
        lede="No bots and no automated replies. A publishing consultant reads every request and replies within 24 hours (Mon to Fri, 9 AM to 7 PM EST) with a plan and a fixed quote."
      />
      <Reviews flushTop={false} />
      <CtaBand
        tone="navy"
        text="Prefer to talk now? Call us or start a live chat and a consultant will answer your questions."
      />
      <Roadmap />
      <FaqSection items={HOME_FAQS} />
    </>
  );
}
