"use client";

import { useEffect, useRef, useState } from "react";
import { ChartNoAxesCombined, Waves } from "lucide-react";
import { createFlow } from "./signal-flow";

const steps = [
  {
    id: "observe",
    name: "Observe",
    heading: "A longer crossing",
    copy: "Over the last hour, crossing times rose from 8 to 21 minutes. That tells us drivers are waiting longer. It doesn’t tell us why.",
    detail:
      "KinesisIQ matches vehicle counts, crossing times and lane reports by time and location so operators can compare what each source recorded.",
    note: "Crossing time in minutes",
  },
  {
    id: "compare",
    name: "Compare",
    heading: "A gap opens up",
    copy: "At this time of day, a crossing usually takes 8 to 11 minutes. Today’s observations are pulling away from that pattern, even though arrivals are steady.",
    detail:
      "KinesisIQ models typical conditions from comparable hours. The gap gives operators a reason to look beyond the number of vehicles arriving.",
    note: "The dashed line shows a typical day.",
  },
  {
    id: "forecast",
    name: "Forecast",
    heading: "How far could the delay grow?",
    copy: "If the current trend continues, the wait could exceed 25 minutes in the next half hour. The range widens as KinesisIQ looks further ahead.",
    detail:
      "Repeated delays form a pattern. Different paths show how the queue could develop if lanes reopen or if the slowdown continues.",
    note: "The shaded area shows a range of possible waits.",
  },
  {
    id: "evidence",
    name: "Evidence",
    heading: "Hold the recommendation",
    copy: "One feed reports a lane closure, but its timestamp is missing. Aporia flags the uncertainty. Operators can verify lane status before they decide whether to divert traffic.",
    detail:
      "The evidence supports a narrower conclusion. Crossing times are rising, but the cause is still unclear.",
    note: "The delay is observable. Its cause remains unresolved.",
  },
];

export function Example() {
  const chapters = useRef<HTMLDivElement>(null);
  const visual = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [index, setIndex] = useState(0);
  const [showTimes, setShowTimes] = useState(false);
  const [noCanvas, setNoCanvas] = useState(false);
  const chart = showTimes || noCanvas;

  useEffect(() => {
    const panel = visual.current!;
    const surface = canvas.current!;
    const sections = Array.from(chapters.current!.children);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stacked = window.matchMedia(
      "(max-width: 900px) and (min-height: 531px)",
    );
    const draw = chart ? null : createFlow(surface);
    let visible = false;
    let frame = 0;
    let lastTime = 0;
    let phase = 0;
    let active = -1;
    let clock = 0;

    function updateStage() {
      // Keep the reading line just below the pinned figure on phones.
      const line = stacked.matches
        ? 71 + panel.offsetHeight + 85
        : window.innerHeight / 2 + 40;
      const bounds = sections.map((section) => section.getBoundingClientRect());
      const current = Math.max(
        0,
        bounds.filter((box) => box.top <= line).length - 1,
      );
      if (current !== active) {
        active = current;
        setIndex(current);
      }
      // Move from clusters to possible paths midway through the forecast.
      const forecast = bounds[2];
      const next =
        current === 3
          ? 4
          : current === 2 && line > forecast.top + forecast.height * 0.45
            ? 3
            : current;
      if (next !== phase) {
        phase = next;
        if (reduced.matches) draw?.(phase, 0, true);
      }
    }

    function animate(now: number) {
      if (now - lastTime >= 32) {
        clock += Math.min(80, now - lastTime) / 1000;
        lastTime = now;
        draw?.(phase, clock, false);
      }
      frame = requestAnimationFrame(animate);
    }

    function sync() {
      cancelAnimationFrame(frame);
      if (!visible) return;
      updateStage();
      if (chart || !draw) return;
      const ratio = Math.min(2, window.devicePixelRatio);
      surface.width = Math.round(surface.clientWidth * ratio);
      surface.height = Math.round(surface.clientHeight * ratio);
      draw(phase, clock, true);
      if (!reduced.matches) frame = requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!draw && !chart) setNoCanvas(true);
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
  }, [chart]);

  return (
    <section className="kiq-workflow" id="how" aria-labelledby="how-title">
      <div className="kiq-wrap kiq-section">
        <h2 id="how-title">
          How it <em>works.</em>
        </h2>
        <p>
          Should operators divert traffic when crossing times rise? Follow the
          signals from a busy border crossing through KinesisIQ’s forecast and
          Aporia’s evidence check.
        </p>
        <div className="kiq-story">
          <figure className="kiq-formation" ref={visual}>
            <div className="kiq-plot">
              <canvas ref={canvas} aria-hidden="true" hidden={chart} />
              {chart && (
                <>
                  <CrossingChart index={index} />
                  <div className="kiq-chart-note">{steps[index].note}</div>
                </>
              )}
            </div>
            <figcaption>
              <nav className="kiq-steps" aria-label="Jump to a stage">
                {steps.map(({ id, name }, i) => (
                  <a
                    key={id}
                    href={"#" + id}
                    aria-current={index === i ? "step" : undefined}
                  >
                    {name}
                  </a>
                ))}
              </nav>
              <div className="kiq-plot-caption">
                <span>Sample data</span>
                {!noCanvas && (
                  <button type="button" onClick={() => setShowTimes(!chart)}>
                    {chart ? (
                      <Waves size={16} />
                    ) : (
                      <ChartNoAxesCombined size={16} />
                    )}
                    {chart ? "View signal flow" : "View crossing times"}
                  </button>
                )}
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

const actual = [8, 9, 8, 10, 11, 14, 16, 19, 21];
const baseline = [9, 8, 9, 9, 10, 9, 11, 10, 10, 10, 9, 10, 9];
const points = (minutes: number[]) =>
  minutes.map((m, i) => [40 + i * 36, 222 - 6 * m].join(",")).join(" ");

function CrossingChart({ index }: { index: number }) {
  const step = steps[index];
  return (
    <svg
      viewBox="0 0 500 258"
      role="img"
      aria-label={`Crossing time in minutes. Observed values over one hour: ${actual.join(", ")}. ${step.note}`}
    >
      {[0, 10, 20, 30].map((min) => (
        <g key={min} transform={`translate(0 ${222 - 6 * min})`}>
          <text y="5">{min}</text>
          <path d="M40 0H472" stroke="#35455c" />
        </g>
      ))}
      <path d="M328 14V222" stroke="#7589a4" strokeDasharray="3 5" />
      <text x="40" y="249">
        −60 min
      </text>
      <text x="328" y="249" textAnchor="middle">
        Now
      </text>
      <text x="472" y="249" textAnchor="end">
        +30 min
      </text>
      {index >= 1 && (
        <polyline
          points={points(baseline)}
          fill="none"
          stroke="#97c3ee"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
      )}
      {index >= 2 && (
        <g opacity={index === 3 ? 0.45 : 1}>
          <path d="M328 96L472 17V90Z" fill="#f2cb903d" />
          <path
            d="M328 96L472 54"
            stroke="#f2cb90"
            strokeDasharray="4 4"
            strokeWidth="2"
          />
        </g>
      )}
      <polyline
        points={points(actual)}
        fill="none"
        stroke="#f2cb90"
        strokeWidth="3"
      />
      {actual.map((min, i) => (
        <circle
          key={i}
          cx={40 + i * 36}
          cy={222 - 6 * min}
          r="4"
          fill="#f2cb90"
        />
      ))}
      <text x="318" y="78" textAnchor="end">
        21 min
      </text>
    </svg>
  );
}
