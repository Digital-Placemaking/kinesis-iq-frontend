import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import AuthCallbackHandler from "./components/AuthCallbackHandler";
import {
  Architecture,
  Closing,
  Evidence,
  Fieldwork,
} from "./components/marketing/Content";
import { Enterprise } from "./components/marketing/Enterprise";
import { IntelligenceFlow } from "./components/marketing/IntelligenceFlow";
import { HeroLogos } from "./components/marketing/Brand";
import { Skyline } from "./components/marketing/Skyline";
import { homeSchema, publicMetadata } from "@/lib/public-site";

export const metadata = publicMetadata("/");

const testimonials = [
  {
    text: "Your technology, it looks fantastic.",
    author: "Sharon Sukhdeo",
    role: "Program Manager, Ontario Centre of Innovation",
  },
  {
    text: "…we're genuinely impressed by what you're building. The vision of transforming physical spaces into AI smart hubs, making the physical world as measurable and responsive as the digital one, is a sophisticated approach to bridging the gap between our physical and digital environments.",
    author: "Tessa Clarance",
    role: "Chief of Staff, GetFresh Ventures",
  },
];

export default function HomePage() {
  return (
    <main id="main" className="kiq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeSchema).replace(/</g, "\\u003c"),
        }}
      />
      <AuthCallbackHandler />
      <section className="kiq-hero">
        <div className="kiq-wrap kiq-intro">
          <HeroLogos />
          <h1>
            Governed Predictive{" "}
            <br />
            <em>Intelligence.</em>
          </h1>
          <p className="kiq-deck">
            KinesisIQ turns operational data into predictions.
          </p>
          <p>
            Anticipate traffic delays, shifts in service demand and supply chain
            risks. Aporia checks the evidence before your team acts.
          </p>
          <div className="kiq-actions">
            <Link className="kiq-button" href="#platform">
              Explore the Platform
            </Link>
            <Link
              className="kiq-button kiq-outline"
              href="/demo/business-sentiment"
              aria-label="View Live Demo of the business sentiment survey"
            >
              View Live Demo
            </Link>
          </div>
        </div>
        <Skyline />
      </section>
      <section id="platform" className="kiq-wrap kiq-section kiq-split">
        <div>
          <h2>
            What is <em>KinesisIQ?</em>
          </h2>
          <p>
            KinesisIQ is a predictive intelligence platform for transportation
            operators, municipal teams and businesses. It connects records from
            different systems to forecast where conditions may change next.
          </p>
          <p>
            A traffic camera, a sensor and an incident log can all describe the
            same delay. KinesisIQ aligns those observations by time and place
            so teams can see whether delays are spreading.
          </p>
          <p>
            Aporia independently checks predictions, recommendations and
            candidate actions against the underlying evidence. It can flag
            contradictions and stop unsupported actions before execution.
          </p>
          <Link href="#how" className="kiq-textlink">
            Follow the five prediction stages <ArrowRight size={18} />
          </Link>
        </div>
        <Architecture />
      </section>
      <IntelligenceFlow />
      <section className="kiq-statement">
        <div className="kiq-wrap">
          <h2>
            See what’s changing.{" "}
            <br />
            Understand what’s emerging.{" "}
            <br />
            <em>Anticipate what’s next.</em>
          </h2>
        </div>
      </section>
      <Enterprise />
      <Evidence />
      <Fieldwork />
      <Closing />
      <section
        id="testimonials"
        className="kiq-wrap kiq-testimonials"
        aria-labelledby="testimonials-title"
      >
        <h2 id="testimonials-title" className="sr-only">
          Testimonials
        </h2>
        {testimonials.map(({ text, author, role }) => (
          <figure key={author}>
            <Quote aria-hidden="true" size={32} fill="currentColor" />
            <blockquote>{text}</blockquote>
            <figcaption>
              <strong>{author}</strong>
              {role}
            </figcaption>
          </figure>
        ))}
      </section>
      <aside className="kiq-wrap kiq-map-credit" aria-label="Toronto map credits">
        Toronto skyline based on{" "}
        <a href="https://www.openstreetmap.org/copyright">
          © OpenStreetMap contributors
        </a>{" "}
        via <a href="https://openfreemap.org/">OpenFreeMap</a> and{" "}
        <a href="https://openmaptiles.org/">OpenMapTiles</a>.{" "}
        <a href="/images/kinesisiq/toronto.geo.json" download>
          Download the adapted map data (ODbL)
        </a>
      </aside>
    </main>
  );
}
