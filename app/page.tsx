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
            Governed Predictive
            <br />
            <em>Intelligence.</em>
          </h1>
          <p className="kiq-deck">
            An end-to-end stack for a safer and more trusted AI.
          </p>
          <p>
            KinesisIQ turns messy data into AI-ready intelligence. Aporia
            validates predictions and actions before execution.
          </p>
          <div className="kiq-actions">
            <Link className="kiq-button" href="#platform">
              Explore the Platform
            </Link>
            <Link className="kiq-button kiq-outline" href="/demo/business-sentiment">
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
            Governed predictive intelligence brings AI security and forecasting
            together. KinesisIQ prepares real-world data for AI models. Aporia
            checks what those models propose before a decision reaches
            operations.
          </p>
          <p>
            KinesisIQ turns CCTV feeds, mobile and IoT signals, logs, telemetry
            and enterprise records into standardized, validated intelligence
            objects that models can interpret together.
          </p>
          <p>
            Aporia independently checks predictions, recommendations and
            candidate actions against the underlying evidence. It can flag
            contradictions and stop unsupported actions before execution.
          </p>
          <Link href="#how" className="kiq-textlink">
            How it works <ArrowRight size={18} />
          </Link>
        </div>
        <Architecture />
      </section>
      <IntelligenceFlow />
      <section className="kiq-statement">
        <div className="kiq-wrap">
          <h2>
            See what’s changing.
            <br />
            Understand what’s emerging.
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
        aria-label="Testimonials"
      >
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
