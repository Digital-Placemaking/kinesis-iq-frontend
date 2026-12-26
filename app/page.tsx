import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import AuthCallbackHandler from "./components/AuthCallbackHandler";
import {
  Architecture,
  Closing,
  Evidence,
  Fieldwork,
  Label,
} from "./components/marketing/Content";
import { Enterprise } from "./components/marketing/Enterprise";
import { Skyline } from "./components/marketing/Skyline";

export const metadata = {
  title: { absolute: "KinesisIQ Inc. | Governed Predictive Intelligence" },
};

export default function HomePage() {
  return (
    <main id="main" className="kiq">
      <AuthCallbackHandler />
      <section className="kiq-hero">
        <div className="kiq-wrap kiq-intro">
          <Label>
            <span>
              <b>KinesisIQ</b> + Aporia
            </span>
          </Label>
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
            <Link className="kiq-button kiq-outline" href="/demo/reporting">
              <Play size={17} />
              View Live Demo
            </Link>
          </div>
        </div>
        <Skyline />
      </section>
      <section id="platform" className="kiq-wrap kiq-section kiq-split">
        <div>
          <Label>The platform</Label>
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
          <Link href="/how-it-works" className="kiq-textlink">
            How it works <ArrowRight size={18} />
          </Link>
        </div>
        <Architecture />
      </section>
      <section className="kiq-statement">
        <div className="kiq-wrap">
          <Label>KinesisIQ + Aporia</Label>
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
    </main>
  );
}
