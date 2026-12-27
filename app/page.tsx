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
            <strong>Governed Predictive Intelligence</strong> is an end-to-end
            architecture that secures the entire AI decision life cycle,
            bridging the gap between chaotic real-world data and reliable
            operational execution.
          </p>
          <p>
            At the input boundary, <strong>The machine learning architecture</strong>{" "}
            functions as a structured intelligence transformation layer,
            ingesting messy, heterogeneous signals from CCTV feeds, mobile
            devices, and IoT sensors to logs, telemetry, and enterprise
            databases and converting them into standardized, validated
            intelligence objects that AI models can reliably parse and reason
            over.
          </p>
          <p>
            Once AI models generate predictions, recommendations, or candidate
            actions from that structured context, <strong>Aporia</strong> acts
            as an external epistemic governance layer before execution,
            validating, corroborating, constraining, and governing every output
            so that bad inferences are stopped before they ever become
            real-world decisions.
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
