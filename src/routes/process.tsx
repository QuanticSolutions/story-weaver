import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/awh/Hero";
import {
  CtaBand,
  FaqSection,
  Roadmap,
  Stats,
  VideoSection,
  VoiceSection,
} from "@/components/awh/Sections";
import { ContactSection } from "@/components/awh/ContactSection";
import { HOME_FAQS } from "@/components/awh/data";
import { pageMeta } from "@/components/awh/meta";

export const Route = createFileRoute("/process")({
  head: () =>
    pageMeta(
      "/process",
      "Our Publishing Process | American Writers Hub",
      "Discover, write, edit, design, publish and market: a simple six-step roadmap from idea to published book with one project manager.",
    ),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title={
          <>
            Six clear steps <em>from idea to bookstore.</em>
          </>
        }
        lede="One project manager guides you from the first call to launch day. You approve every milestone, and you always know what happens next."
        sets={[
          [12, 6, 18],
          [16, 14, 2],
        ]}
      />
      <Roadmap />
      <Stats />
      <VoiceSection />
      <VideoSection />
      <CtaBand
        tone="red"
        text="Book a free call and get a step-by-step plan and fixed quote for your book within 24 hours."
      />
      <FaqSection items={HOME_FAQS} />
      <ContactSection />
    </>
  );
}
