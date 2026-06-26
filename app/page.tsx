import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const productCards = [
  {
    title: "Bottle Juice",
    description:
      "Bright fruit flavor, easy-to-carry bottles, and a shelf presence that feels fresh before the cap is even opened.",
    tone: "gold",
  },
  {
    title: "Tasty Treats",
    description:
      "Playful snacks made for impulse picks, lunch boxes, and the kind of repeat cravings that build loyal customers.",
    tone: "berry",
  },
];

const notes = [
  "Simple pages that load fast and read cleanly on mobile.",
  "Server-rendered HTML for stronger search engine visibility.",
  "Clear product-first storytelling instead of filler marketing language.",
];

export default function HomePage() {
  return (
    <div className="container">
      <section className="hero section">
        <div className="hero-copy surface-panel fade-up">
          <span className="eyebrow">Freshly presented</span>
          <h1>Bottle juice and tasty treats with a brighter online presence.</h1>
          <p className="lead">
            The site is intentionally minimal, but not plain. It gives product
            pages room to breathe, keeps the message crisp, and puts flavor,
            packaging, and trust at the center.
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="button button-primary">
              Contact Us
            </Link>
            <Link href="/about" className="button button-secondary">
              About The Brand
            </Link>
          </div>
          <div className="hero-notes">
            {notes.map((note) => (
              <div key={note} className="note-pill">
                <span className="note-dot" aria-hidden="true" />
                <p>{note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-stage fade-up-delayed" aria-hidden="true">
          <div className="stage-card stage-card-large juice-card">
            <span className="stage-label">Bottle Juice</span>
            <div className="bottle-row">
              <span className="bottle bottle-amber" />
              <span className="bottle bottle-citrus" />
              <span className="bottle bottle-rose" />
            </div>
          </div>
          <div className="stage-card stage-card-small treat-card">
            <span className="stage-label">Tasty Treats</span>
            <div className="treat-grid">
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="section product-showcase">
        <div className="section-heading">
          <span className="eyebrow">Product focus</span>
          <h2>Two everyday categories, styled to feel lively and reliable.</h2>
        </div>
        <div className="showcase-grid">
          {productCards.map((card) => (
            <article
              key={card.title}
              className={`showcase-card reveal-card showcase-${card.tone}`}
            >
              <div className="showcase-orb" aria-hidden="true" />
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section editorial-grid">
        <div className="editorial-callout reveal-card">
          <span className="eyebrow">Built to feel clean</span>
          <h2>The design speaks softly, so the products stand out loudly.</h2>
          <p>
            Instead of oversized claims and cluttered blocks, the interface uses
            strong type, warm color, layered cards, and deliberate spacing to
            create something calmer and more premium.
          </p>
        </div>
        <div className="editorial-stack">
          <div className="stack-card reveal-card">
            <strong>Search-ready</strong>
            <p>
              Static server-rendered pages, page metadata, `robots.txt`, and a
              sitemap are already in place.
            </p>
          </div>
          <div className="stack-card reveal-card">
            <strong>Mobile-first feel</strong>
            <p>
              Layouts stack cleanly, buttons stay reachable, and spacing scales
              down without collapsing the visual rhythm.
            </p>
          </div>
          <div className="stack-card reveal-card">
            <strong>Ready for expansion</strong>
            <p>
              Product detail pages, distribution info, or backend form handling
              can be added later without redesigning everything.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
