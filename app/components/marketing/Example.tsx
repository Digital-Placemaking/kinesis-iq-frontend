"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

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

export function CrossingExample() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const step = steps[index];

  return (
    <details
      className="kiq-crossing kiq-rows"
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>
        Explore a border crossing example <Plus size={20} aria-hidden="true" />
      </summary>
      {open && (
        <div className="kiq-split">
          <div>
            <h3>Should operators divert traffic?</h3>
            <div
              className="kiq-crossing-steps"
              role="group"
              aria-label="Example stage"
            >
              {steps.map(({ id, name }, i) => (
                <button
                  type="button"
                  key={id}
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                >
                  {name}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              <h4>{step.heading}</h4>
              <p>{step.copy}</p>
              <p>{step.detail}</p>
            </div>
          </div>
          <figure className="kiq-plot">
            <CrossingChart index={index} />
            <figcaption className="kiq-chart-note">
              Sample data · {step.note}
            </figcaption>
          </figure>
        </div>
      )}
    </details>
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
