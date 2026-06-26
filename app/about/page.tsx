import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "A clean overview of the product direction, visual tone, and brand character behind the bottle juice and tasty treats range.",
  alternates: {
    canonical: "/about",
  },
};

const principles = [
  {
    title: "Easy to recognize",
    copy: "Clear product naming and uncluttered presentation help the range feel immediate on first glance.",
  },
  {
    title: "Fresh in tone",
    copy: "Warm highlights, fruit-inspired colors, and balanced whitespace keep the mood lively without becoming noisy.",
  },
  {
    title: "Built for trust",
    copy: "The overall feel stays grounded and straightforward so the experience reads as dependable, not overdesigned.",
  },
];

export default function AboutPage() {
  return (
    <div className="container">
      <section className="page-hero section">
        <div className="section-heading narrow fade-up">
          <span className="eyebrow">About</span>
          <h1>A sharper identity for bottle juice and tasty treats.</h1>
          <p className="lead">
            The brand direction behind this site is simple: keep the experience
            bright, practical, and polished enough to make everyday products
            feel a little more memorable.
          </p>
        </div>
      </section>

      <section className="section about-feature">
        <div className="about-story reveal-card">
          <h2>Less filler, more flavor in the presentation.</h2>
          <p>
            The site avoids the usual generic food-company language and leans
            into a cleaner editorial rhythm instead. That makes the pages easier
            to scan, easier to trust, and much easier to grow over time.
          </p>
          <p>
            Bottle juice leads with freshness and color. Tasty treats bring the
            lighter, playful side of the range. Together they shape a product
            mix that can be shown with clarity instead of noise.
          </p>
        </div>
        <div className="about-aside reveal-card" aria-hidden="true">
          <div className="flavor-band flavor-band-citrus" />
          <div className="flavor-band flavor-band-mango" />
          <div className="flavor-band flavor-band-berry" />
          <div className="flavor-caption">Fresh. Bright. Familiar.</div>
        </div>
      </section>

      <section className="section principles-grid">
        {principles.map((principle) => (
          <article key={principle.title} className="principle-card reveal-card">
            <span className="principle-index" aria-hidden="true">
              0{principles.indexOf(principle) + 1}
            </span>
            <h3>{principle.title}</h3>
            <p>{principle.copy}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
