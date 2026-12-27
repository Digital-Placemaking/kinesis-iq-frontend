import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { diagrams, scenes } from "@/lib/marketing-images";

const columnSizes =
  "(max-width: 800px) 90vw, (max-width: 1150px) 43vw, (max-width: 1582px) 41vw, 648px";

export function Photo({
  scene,
  priority = false,
}: {
  scene: keyof typeof scenes;
  priority?: boolean;
}) {
  const { url, alt } = scenes[scene];
  return (
    <div className="kiq-photo">
      <Image
        fill
        priority={priority}
        src={url}
        alt={alt}
        sizes={columnSizes}
      />
    </div>
  );
}

export function DiagramLink({
  file,
  children,
}: {
  file: keyof typeof diagrams;
  children: ReactNode;
}) {
  return (
    <a
      className="kiq-textlink"
      href={diagrams[file]}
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
      <a href={diagrams.architecture} target="_blank" rel="noopener">
        <Image
          src={diagrams.architecture}
          width={1376}
          height={768}
          sizes={columnSizes}
          alt="Raw signals pass through KinesisIQ to AI models. Aporia checks the resulting predictions and actions before execution."
        />
        <span className="sr-only">Open full diagram in a new tab</span>
      </a>
      <figcaption>
        <DiagramLink file="architecture">
          View the KinesisIQ and Aporia architecture
        </DiagramLink>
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
            How cities forecast service demand <ArrowRight size={17} />
          </Link>
        </article>
        <article>
          <Photo scene="transportation" />
          <h3>Blue Water Bridge</h3>
          <p>
            The Ontario Centre of Innovation’s Ontario Vehicle Innovation
            Network supported a paid KinesisIQ pilot to study changes in
            cross-border traffic and freight movement.
          </p>
          <Link href="/how-it-works#transportation" className="kiq-textlink">
            How operators anticipate traffic delays <ArrowRight size={17} />
          </Link>
        </article>
      </div>
      <aside className="kiq-quote">
        <p>
          Two national research projects with Mitacs have included Aporia. An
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
