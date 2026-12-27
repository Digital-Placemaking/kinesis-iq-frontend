import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Applications,
  Closing,
  Evidence,
  Fieldwork,
  Photo,
} from "../components/marketing/Content";
import { publicMetadata } from "@/lib/public-site";

export const metadata = publicMetadata("/about-us");

const stages = [
  ["Events", "A resident reports a delay. A sensor records a slower crossing."],
  ["Measures", "Count delays and measure their duration by time and place."],
  [
    "Indicators",
    "Compare this week’s delays with the usual range for the route.",
  ],
  [
    "Behavioural signals",
    "Identify where delays are becoming more frequent or lasting longer.",
  ],
  [
    "Emerging patterns",
    "Check whether related changes recur across neighbouring routes.",
  ],
  [
    "Developing conditions",
    "Estimate where pressure may spread if the pattern continues.",
  ],
];

export default function About() {
  return (
    <main id="main" className="kiq">
      <section className="kiq-wrap kiq-section kiq-split kiq-inner">
        <div>
          <h1>
            About <em>KinesisIQ Inc.</em>
          </h1>
          <p className="kiq-deck">
            We help teams spot changes early and decide when to act.
          </p>
          <p>
            KinesisIQ Inc. builds tools for transportation operators, local
            governments and businesses. KinesisIQ finds patterns across their
            data and forecasts what may happen next. Aporia checks whether the
            evidence supports each recommendation.
          </p>
          <Link className="kiq-textlink" href="/how-it-works">
            How the platform works <ArrowRight size={18} />
          </Link>
        </div>
        <Photo scene="civic" priority />
      </section>
      <section className="kiq-band">
        <div className="kiq-wrap kiq-section">
          <h2>
            What can a forecast <em>add to a report?</em>
          </h2>
          <div className="kiq-columns">
            <p>
              By the time a monthly report shows worsening congestion, growing
              housing pressure or a rise in operational risk, teams may already
              have committed their resources elsewhere.
            </p>
            <p>
              KinesisIQ looks for unusual activity, geographic concentrations
              and changes in the pace of events. It connects developments across
              systems that might look unrelated in isolation.
            </p>
          </div>
          <table className="kiq-table">
            <caption className="sr-only">
              Questions answered by traditional business intelligence and KinesisIQ
            </caption>
            <thead>
              <tr>
                <th scope="col">Traditional BI</th>
                <th scope="col">KinesisIQ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>What happened?</td>
                <td>What is changing, and why?</td>
              </tr>
              <tr>
                <td>Where did it happen?</td>
                <td>Where are related patterns emerging?</td>
              </tr>
              <tr>
                <td>How much happened?</td>
                <td>Is the change accelerating or slowing?</td>
              </tr>
              <tr>
                <td>How does performance compare?</td>
                <td>What may happen next, and where should we look first?</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="kiq-wrap kiq-section kiq-split kiq-use">
        <div>
          <h2>
            How a traffic delay <em>becomes a pattern.</em>
          </h2>
          <p>
            A single delay can be routine. When delays last longer, spread to
            nearby routes and recur at the same times, operators have a reason
            to investigate.
          </p>
          <Photo scene="transportation" />
        </div>
        <ol className="kiq-list">
          {stages.map(([name, example]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{example}</p>
            </li>
          ))}
        </ol>
      </section>
      <Evidence />
      <section className="kiq-wrap kiq-section kiq-split">
        <div>
          <h2>
            Where teams put predictions <em>to work.</em>
          </h2>
          <Link className="kiq-textlink" href="/how-it-works#applications">
            Explore applications by sector <ArrowRight size={18} />
          </Link>
        </div>
        <Applications
          rows={[
            [
              "Trade corridors",
              "Identify operating conditions that could disrupt the movement of goods and people.",
            ],
            [
              "Transportation systems",
              "Recognize changing traffic patterns and developing congestion across connected routes.",
            ],
            [
              "Civic systems",
              "Connect community activity and service requests to anticipate changes in local demand.",
            ],
            [
              "Infrastructure operations",
              "Identify risks and opportunities across assets, maintenance schedules and service networks.",
            ],
            [
              "Housing and development",
              "Compare permit activity, inspections and neighbourhood signals to investigate emerging housing pressures.",
            ],
          ]}
        />
      </section>
      <div className="kiq-band">
        <Fieldwork />
      </div>
      <Closing />
    </main>
  );
}
