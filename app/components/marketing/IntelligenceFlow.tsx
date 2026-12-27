"use client";

import { useEffect, useRef, useState } from "react";
import { createFlow } from "./signal-flow";

const steps = [
  {
    id: "events",
    name: "Events",
    heading: "From raw data to events",
    copy: "Sensors, logs, databases and written reports describe activity in different formats. KinesisIQ brings those records into a common structure.",
    detail:
      "Each event captures what happened, when and where it happened, and which source reported it. That link to the source stays with the event as the analysis develops.",
    caption: "Different sources align on a common timeline.",
  },
  {
    id: "measures",
    name: "Measures",
    heading: "From events to measures",
    copy: "KinesisIQ groups related events by time, location or activity. It counts how often they occur, measures how long they last and calculates rates of change.",
    detail:
      "Using consistent units and time windows makes it possible to compare activity across systems and over time.",
    caption: "Related events combine into comparable measures.",
  },
  {
    id: "indicators",
    name: "Indicators",
    heading: "From measures to indicators",
    copy: "A measure describes activity. An indicator shows when that activity departs from its usual pattern.",
    detail:
      "KinesisIQ compares measures with historical baselines and related signals. It looks for shifts that persist, accelerate or appear across several sources at once.",
    caption: "Clusters reveal where signals change together.",
  },
  {
    id: "predictions",
    name: "Predictions",
    heading: "From indicators to predictions",
    copy: "KinesisIQ tracks how indicators move together and projects how conditions could develop if those relationships continue.",
    detail:
      "Each path represents a possible outcome. As the paths spread apart, the forecast becomes less certain.",
    caption: "Possible outcomes diverge as uncertainty grows.",
  },
  {
    id: "governance",
    name: "Governance",
    heading: "Governed intelligence",
    copy: "Aporia checks each prediction or proposed action against its supporting evidence. It traces the sources, checks timing and looks for contradictions or missing context.",
    detail:
      "Aporia can qualify a conclusion, defer a recommendation or leave a question unresolved. Decision-makers see what the evidence supports and what still needs verification before they act.",
    caption: "Orange signals still need verification.",
  },
];

export function IntelligenceFlow() {
  const chapters = useRef<HTMLDivElement>(null);
  const visual = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [index, setIndex] = useState(0);
  const [noCanvas, setNoCanvas] = useState(false);

  useEffect(() => {
    const panel = visual.current!;
    const surface = canvas.current!;
    const sections = Array.from(chapters.current!.children);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stacked = window.matchMedia(
      "(max-width: 900px) and (min-height: 531px)",
    );
    const draw = createFlow(surface);
    let visible = false;
    let frame = 0;
    let lastTime = 0;
    let active = 0;
    let clock = 0;

    function updateStage() {
      // Keep the reading line just below the pinned figure on phones.
      const line = stacked.matches
        ? 71 + panel.offsetHeight + 85
        : window.innerHeight / 2 + 40;
      const current = Math.max(
        0,
        sections.filter(
          (section) => section.getBoundingClientRect().top <= line,
        ).length - 1,
      );
      if (current === active) return;
      active = current;
      setIndex(current);
      if (reduced.matches) draw?.(active, 0, true);
    }

    function animate(now: number) {
      if (now - lastTime >= 32) {
        clock += Math.min(80, now - lastTime) / 1000;
        lastTime = now;
        draw?.(active, clock, false);
      }
      frame = requestAnimationFrame(animate);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (!visible) return;
      updateStage();
      if (!draw) return;
      const ratio = Math.min(2, window.devicePixelRatio);
      surface.width = Math.round(surface.clientWidth * ratio);
      surface.height = Math.round(surface.clientHeight * ratio);
      draw(active, clock, true);
      if (!reduced.matches) frame = requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!draw) setNoCanvas(true);
      sync();
    });
    const resize = new ResizeObserver(sync);
    const onScroll = () => {
      if (visible) updateStage();
    };
    observer.observe(panel);
    resize.observe(panel);
    resize.observe(chapters.current!);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", sync);
      reduced.removeEventListener("change", sync);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="kiq-workflow" id="how" aria-labelledby="how-title">
      <div className="kiq-wrap kiq-section">
        <h2 id="how-title">
          How it <em>works.</em>
        </h2>
        <p>
          KinesisIQ turns heterogeneous data into events, measures, indicators
          and predictions. Aporia checks which conclusions the evidence supports
          so teams can act on governed intelligence.
        </p>
        <div className="kiq-story">
          <figure className="kiq-formation" ref={visual}>
            <div className="kiq-plot">
              <canvas ref={canvas} aria-hidden="true" hidden={noCanvas} />
              {noCanvas && (
                <ol className="kiq-flow-fallback" aria-hidden="true">
                  {steps.map((step, i) => (
                    <li key={step.id} data-active={index === i}>
                      {step.name}
                    </li>
                  ))}
                </ol>
              )}
            </div>
            <figcaption>
              <nav className="kiq-steps" aria-label="Jump to a stage">
                {steps.map(({ id, name }, i) => (
                  <a
                    key={id}
                    href={"#" + id}
                    aria-label={name}
                    aria-current={index === i ? "step" : undefined}
                  >
                    <span className="kiq-step-name">{name}</span>
                    <span className="kiq-step-number">0{i + 1}</span>
                  </a>
                ))}
              </nav>
              <div className="kiq-plot-caption">
                <span className="kiq-step-number">{steps[index].name} · </span>
                {steps[index].caption}
              </div>
            </figcaption>
          </figure>
          <div className="kiq-chapters" ref={chapters}>
            {steps.map((step, i) => (
              <section
                id={step.id}
                key={step.id}
                tabIndex={-1}
                aria-label={step.name}
              >
                <span className="kiq-number" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{step.heading}</h3>
                <p>{step.copy}</p>
                <p>{step.detail}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
