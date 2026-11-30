import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/awh/Hero";
import { Bookshelf, CtaBand, Genres, Reviews, Showcase } from "@/components/awh/Sections";
import { ContactSection } from "@/components/awh/ContactSection";
import { pageMeta } from "@/components/awh/meta";

export const Route = createFileRoute("/portfolio")({
  head: () =>
    pageMeta(
      "/portfolio",
      "Portfolio: Book Covers We Designed & Published | American Writers Hub",
      "Browse real book covers designed, formatted and published by American Writers Hub across fiction, children's, memoir, faith and poetry.",
    ),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Real books, <em>real authors.</em>
          </>
        }
        lede="Every cover on this page was designed, formatted and published by our in-house team. Filter by genre and open any book to see the full wrap."
        sets={[
          [3, 15, 9],
          [7, 13, 19],
          [4, 1, 20],
        ]}
        actions={
          <>
            <a className="btn btn--navy" href="#portfolio">
              Browse the bookshelf
            </a>
            <a className="btn btn--ghost" href="#contact">
              Get a quote
            </a>
          </>
        }
      />
      <Bookshelf />
      <CtaBand
        tone="navy"
        text="Want a cover like these? Our designers send several original concepts for your genre."
      />
      <Genres />
      <Showcase />
      <Reviews />
      <ContactSection title="Let's design your book next" />
    </>
  );
}
