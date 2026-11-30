import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/awh/Hero";
import { FaqSection, Formats, Platforms, Roadmap, Stats } from "@/components/awh/Sections";
import { ContactSection } from "@/components/awh/ContactSection";
import { GetPublishedWizard } from "@/components/awh/GetPublishedWizard";
import { PUBLISH_FAQS } from "@/components/awh/data";
import { pageMeta } from "@/components/awh/meta";

export const Route = createFileRoute("/get-published")({
  head: () =>
    pageMeta(
      "/get-published",
      "Get Published: Publish Your Book on 200+ Platforms | American Writers Hub",
      "Publish your book on Amazon, Apple Books and 200+ platforms. Free consultation, NDA protection and a dedicated project manager.",
    ),
  component: GetPublishedPage,
});

function GetPublishedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get published"
        title={
          <>
            Publish your book <em>with confidence.</em>
          </>
        }
        lede="Answer a few quick questions and we'll prepare a publishing plan for your book. It takes about two minutes, and your details stay confidential."
        sets={[
          [15, 4, 17],
          [10, 13, 6],
        ]}
        actions={
          <>
            <a className="btn btn--navy" href="#start">
              Start the 2-minute plan
            </a>
            <a className="btn btn--ghost" href="#contact">
              Just send a message
            </a>
          </>
        }
      />
      <Stats />
      <section className="sec" id="start" aria-labelledby="w-h">
        <div className="wrap">
          <div className="head">
            <h2 className="h2" id="w-h">
              Build your publishing plan
            </h2>
            <p className="lede">
              Tell us where your book is today. A senior consultant reviews your answers and
              contacts you within one business day.
            </p>
          </div>
          <div className="wizard-shell">
            <GetPublishedWizard />
          </div>
        </div>
      </section>
      <Platforms title="Your book, on every major store" />
      <Formats />
      <Roadmap />
      <FaqSection items={PUBLISH_FAQS} />
      <ContactSection />
    </>
  );
}
