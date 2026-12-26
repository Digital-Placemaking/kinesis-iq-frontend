import { CrossingExample } from "../components/marketing/Example";
import { IntelligenceFlow } from "../components/marketing/IntelligenceFlow";
import { ArrowDown } from "lucide-react";
import {
  Applications,
  Architecture,
  Closing,
  DiagramLink,
  Evidence,
  Photo,
} from "../components/marketing/Content";
import { Enterprise } from "../components/marketing/Enterprise";

export const metadata = {
  title: "How It Works",
  description:
    "How KinesisIQ and Aporia connect and evaluate signals in transportation, civic systems and enterprise operations.",
};

const sectors = [
  {
    id: "transportation",
    label: "Transportation and infrastructure",
    question: "Where could a queue ",
    emphasis: "form next?",
    intro:
      "A change in traffic volume tells only part of the story. KinesisIQ connects freight activity, asset conditions, incidents, weather, sensor feeds and operational events across teams and systems.",
    example:
      "If crossing times rise as a storm approaches, Aporia checks whether lane closures or gaps in sensor coverage could also explain the delay. Operators can investigate before changing how they route traffic.",
    validation:
      "At Blue Water Bridge, a paid pilot is exploring how these signals can give operators earlier warning of pressure along a cross-border trade corridor.",
    diagram: "corridor",
    link: "View the corridor architecture",
    rows: [
      [
        "Trade corridors",
        "Track how changes in freight volumes and travel times affect the movement of goods and people along a route.",
      ],
      [
        "Bridges and border crossings",
        "Compare arrivals, lane availability and crossing times to recognize developing congestion.",
      ],
      [
        "Transportation networks",
        "Identify repeated shifts in traffic speed and volume before they become obvious in periodic reports.",
      ],
      [
        "Infrastructure operations",
        "Connect asset condition, maintenance records and incidents to identify where operating risks are growing.",
      ],
      [
        "Regional mobility",
        "Give agencies a shared view of route changes and disruptions that cross jurisdictional boundaries.",
      ],
    ],
  },
  {
    id: "civic",
    label: "Civic predictive intelligence",
    question: "Which neighbourhood needs ",
    emphasis: "attention?",
    intro:
      "A 311 request can describe a single service concern. Nearby inspections, permits, infrastructure records and changes in travel patterns may reveal a broader shift. KinesisIQ connects those records with census data, surveys and environmental signals.",
    example:
      "A rise in complaints could reflect growing demand or a change in how residents report problems. Aporia checks timing, data sources and conflicting evidence before teams draw a conclusion. The municipal question guides the choice of data and indicators.",
    validation:
      "KinesisIQ has applied this approach to the City of Toronto’s CKAN open data. It works alongside municipal systems so staff can investigate emerging conditions and decide how to respond.",
    diagram: "civic-system",
    link: "View the civic architecture",
    rows: [
      [
        "Neighbourhood intelligence",
        "Find clusters of changing activity and compare them with the usual pattern for that place and time.",
      ],
      [
        "Service demand",
        "Track the frequency, severity and persistence of service requests to anticipate pressure on local teams.",
      ],
      [
        "Infrastructure and property",
        "Relate inspections and permits to service activity and infrastructure conditions on nearby streets.",
      ],
      [
        "Cross-departmental awareness",
        "Connect records that sit with different departments to see which changes may share an explanation.",
      ],
      [
        "Emerging operational pressure",
        "Flag unusual concentrations and sustained acceleration for investigation before the situation escalates.",
      ],
      [
        "Planning and prioritization",
        "Help municipal leaders decide where to investigate first and where additional resources could help.",
      ],
    ],
  },
] as const;

export default function HowItWorks() {
  return (
    <main id="main" className="kiq">
      <section className="kiq-wrap kiq-section kiq-inner">
        <h1>
          Governed Predictive <em>Intelligence.</em>
        </h1>
        <p className="kiq-deck">An end-to-end trusted AI decision stack.</p>
        <div className="kiq-split kiq-use">
          <Architecture />
          <div>
            <h2>
              Enterprise <em>Capabilities</em>
            </h2>
            <p>
              KinesisIQ converts raw signals into validated intelligence objects
              that AI systems can use. It models how complex systems change over
              time and forecasts the conditions they are likely to produce.
            </p>
            <p>
              Aporia validates AI-generated predictions, recommendations and
              actions before execution. It checks for corroborating evidence and
              sets limits on what can proceed.
            </p>
            <a className="kiq-textlink" href="#how">
              Follow the process <ArrowDown size={17} />
            </a>
          </div>
        </div>
      </section>
      <IntelligenceFlow />
      <section id="applications" className="kiq-band">
        <div className="kiq-wrap kiq-index">
          <nav aria-label="Applications">
            <a href="#transportation">
              Transportation <ArrowDown />
            </a>
            <a href="#civic">
              Civic <ArrowDown />
            </a>
            <a href="#enterprise">
              Enterprise <ArrowDown />
            </a>
          </nav>
        </div>
      </section>
      {sectors.map((sector) => (
        <section
          className="kiq-wrap kiq-section kiq-sector"
          id={sector.id}
          key={sector.id}
          aria-label={sector.label}
        >
          <h2>
            {sector.question}
            <em>{sector.emphasis}</em>
          </h2>
          <div className="kiq-columns">
            <p>{sector.intro}</p>
            <p>{sector.example}</p>
          </div>
          <div className="kiq-split kiq-use">
            <div>
              <Photo scene={sector.id} />
              <DiagramLink file={sector.diagram}>{sector.link}</DiagramLink>
            </div>
            <Applications rows={sector.rows} />
          </div>
          <p className="kiq-note">{sector.validation}</p>
          {sector.id === "transportation" && <CrossingExample />}
        </section>
      ))}
      <Enterprise />
      <Evidence />
      <Closing />
    </main>
  );
}
