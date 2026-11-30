import { createFileRoute } from "@tanstack/react-router";
import { HomeHero } from "@/components/awh/Hero";
import {
  Bookshelf,
  CtaBand,
  FaqSection,
  Genres,
  Platforms,
  Reviews,
  Roadmap,
  ServicesTabs,
  Showcase,
  VideoSection,
  VoiceSection,
} from "@/components/awh/Sections";
import { ContactSection } from "@/components/awh/ContactSection";
import { HOME_FAQS } from "@/components/awh/data";

const TITLE = "Book Publishing & Ghostwriting Services | American Writers Hub";
const DESCRIPTION =
  "Publish your book with American Writers Hub. Ghostwriters, editors and designers take your book from idea to Amazon and 200+ stores. Free consultation.";

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://americanwritershub.com/#org",
      name: "American Writers Hub",
      url: "https://americanwritershub.com/",
      logo: "https://americanwritershub.com/img/logo.png",
      image: "https://americanwritershub.com/img/og-image.jpg",
      telephone: "+1-251-279-7481",
      email: "info@americanwritershub.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1500 N Grant St Ste R",
        addressLocality: "Denver",
        addressRegion: "CO",
        postalCode: "80203",
        addressCountry: "US",
      },
      sameAs: [
        "https://www.facebook.com/share/1FPwJqeBXS/",
        "https://instagram.com/americanwritershub06",
      ],
    },
    {
      "@type": "VideoObject",
      name: "American Writers Hub: how we bring books to life",
      description:
        "A look at the book covers, services and publishing platforms behind American Writers Hub books.",
      thumbnailUrl: "https://americanwritershub.com/video/awh-promo-poster.jpg",
      contentUrl: "https://americanwritershub.com/video/awh-promo.mp4",
      uploadDate: "2026-11-10",
      duration: "PT28S",
    },
    {
      "@type": "FAQPage",
      mainEntity: HOME_FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://americanwritershub.com/" },
      { property: "og:video", content: "https://americanwritershub.com/video/awh-promo.mp4" },
      { property: "og:video:type", content: "video/mp4" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: "https://americanwritershub.com/" },
      { rel: "preload", as: "image", href: "/img/covers/c15.webp", type: "image/webp" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(JSON_LD) }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HomeHero />
      <Platforms />
      <Showcase />
      <VideoSection />
      <VoiceSection />
      <ServicesTabs />
      <CtaBand
        tone="navy"
        text="Talk to a publishing consultant today. Your first consultation is free, and you keep 100% of your rights and royalties."
      />
      <Bookshelf />
      <CtaBand
        tone="red"
        text="From manuscript to Amazon in weeks. One project manager guides you through every step."
      />
      <Roadmap />
      <Genres />
      <Reviews />
      <CtaBand
        tone="navy"
        text="Join 1,200+ authors who published with American Writers Hub. Get a fixed quote within 24 hours."
      />
      <FaqSection items={HOME_FAQS} />
      <ContactSection />
    </>
  );
}
