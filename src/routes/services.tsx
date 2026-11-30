import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/awh/Hero";
import {
  CtaBand,
  FaqSection,
  Platforms,
  Reviews,
  Roadmap,
  ServicesTabs,
  VoiceSection,
} from "@/components/awh/Sections";
import { ContactSection } from "@/components/awh/ContactSection";
import { HOME_FAQS } from "@/components/awh/data";
import { pageMeta } from "@/components/awh/meta";

export const Route = createFileRoute("/services")({
  head: () =>
    pageMeta(
      "/services",
      "Book Publishing Services | American Writers Hub",
      "Ghostwriting, editing, cover and interior design, publishing, audiobooks and book marketing, all done in-house. Free consultation.",
    ),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Everything your book needs, <em>under one roof.</em>
          </>
        }
        lede="Ghostwriters, editors, designers and marketers who work as one team. Choose a single service or let us take your book from idea to launch."
        sets={[
          [13, 16, 10],
          [4, 15, 17],
          [3, 12, 19],
        ]}
      />
      <ServicesTabs flushTop={false} />
      <Platforms />
      <VoiceSection />
      <CtaBand
        tone="red"
        text="Not sure which service you need? A consultant will map out the right plan for your book, free."
      />
      <Roadmap />
      <Reviews flushTop={false} />
      <FaqSection items={HOME_FAQS} />
      <ContactSection />
    </>
  );
}
