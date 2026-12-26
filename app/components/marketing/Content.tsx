import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2, Plus } from "lucide-react";
import type { ReactNode } from "react";

const base = "/images/kinesisiq/";

export function Label({ children }: { children: ReactNode }) {
  return <div className="kiq-label">{children}</div>;
}

export function Photo({
  scene,
  priority = false,
}: {
  scene: "transportation" | "civic" | "enterprise";
  priority?: boolean;
}) {
  const descriptions = {
    transportation:
      "Freight trucks and cars crossing twin bridge spans at dusk",
    civic: "Pedestrians crossing in front of a Toronto streetcar",
    enterprise: "Aerial view of freight moving through a container terminal",
  };
  return (
    <div className="kiq-photo">
      <Image
        fill
        priority={priority}
        src={base + scene + ".webp"}
        alt={descriptions[scene]}
        sizes="(max-width: 800px) 100vw, 48vw"
      />
    </div>
  );
}

export function DiagramLink({
  file,
  children,
}: {
  file: string;
  children: ReactNode;
}) {
  return (
    <a
      className="kiq-textlink"
      href={base + file + ".jpg"}
      target="_blank"
      rel="noopener"
    >
      <Maximize2 size={16} />
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Architecture() {
  return (
    <figure className="kiq-architecture">
      <a href={base + "architecture.jpg"} target="_blank" rel="noopener">
        <Image
          src={base + "architecture.jpg"}
          width={1376}
          height={768}
          sizes="(max-width: 800px) 100vw, 55vw"
          alt="Raw signals pass through KinesisIQ to AI models. Aporia checks the resulting predictions and actions before execution. Open full diagram in a new tab."
        />
      </a>
      <figcaption>
        <DiagramLink file="architecture">View full architecture</DiagramLink>
      </figcaption>
    </figure>
  );
}

export function Applications({
  rows,
}: {
  rows: readonly (readonly string[])[];
}) {
  return (
    <div className="kiq-rows">
      {rows.map(([title, body], index) => (
        <details key={title} open={index === 0}>
          <summary>
            {title}
            <Plus aria-hidden size={20} />
          </summary>
          <p>{body}</p>
        </details>
      ))}
    </div>
  );
}

export function Evidence() {
  return (
    <section className="kiq-band">
      <div className="kiq-wrap kiq-section kiq-split">
        <div>
          <Label>Aporia</Label>
          <h2>
            What does the evidence <em>support?</em>
          </h2>
          <p>
            KinesisIQ identifies what may be changing. Aporia checks whether the
            evidence justifies a prediction, recommendation or proposed action
            before anyone relies on it.
          </p>
          <DiagramLink file="inference">View the inference loop</DiagramLink>
        </div>
        <ol className="kiq-list">
          <li>
            <h3>Trace the sources</h3>
            <p>
              Where did the information come from? Aporia checks for missing
              context, uncertain origins and records that refer to different
              time periods.
            </p>
          </li>
          <li>
            <h3>Test competing explanations</h3>
            <p>
              Aporia looks for independent support, conflicting signals and
              other ways to interpret the same pattern.
            </p>
          </li>
          <li>
            <h3>Set limits on action</h3>
            <p>
              When evidence is incomplete, Aporia can qualify a conclusion,
              defer a decision or leave the question unresolved. People retain
              responsibility for the decision.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function Fieldwork() {
  return (
    <section className="kiq-wrap kiq-section">
      <Label>Applications and research</Label>
      <h2>
        From research to <em>operations.</em>
      </h2>
      <div className="kiq-field">
        <article>
          <Photo scene="civic" />
          <h3>City of Toronto open data</h3>
          <p>
            KinesisIQ has used operational and permit activity from Toronto’s
            CKAN open data portal to identify neighbourhood patterns and develop
            early indicators of changing conditions.
          </p>
          <Link href="/how-it-works#civic" className="kiq-textlink">
            Civic intelligence <ArrowRight size={17} />
          </Link>
        </article>
        <article>
          <Photo scene="transportation" />
          <h3>Blue Water Bridge</h3>
          <p>
            A paid pilot through the Ontario Centre of Innovation’s Ontario
            Vehicle Innovation Network applies KinesisIQ to changes in
            cross-border traffic and freight movement.
          </p>
          <Link href="/how-it-works#transportation" className="kiq-textlink">
            Corridor operations <ArrowRight size={17} />
          </Link>
        </article>
      </div>
      <aside className="kiq-quote">
        <Label>Mitacs research</Label>
        <p>
          Aporia is part of two national research projects with Mitacs. An
          international AI researcher reviewing the work wrote, “The project is
          highly likely to deliver substantial novelty and original
          contributions beyond the current state of the art.”
        </p>
      </aside>
    </section>
  );
}

export function Closing() {
  return (
    <section className="kiq-close">
      <div className="kiq-wrap">
        <h2>
          What do you need to <em>anticipate?</em>
        </h2>
        <Link className="kiq-button" href="/contact?interest=demo">
          Request a Demo <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
