"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Label } from "./Content";

const steps = [
  {
    name: "Observe",
    heading: "A longer crossing",
    copy: "Over the last hour, crossing times rose from 8 to 21 minutes. That tells us drivers are waiting longer. It doesn’t tell us why.",
    note: "Crossing time in minutes",
  },
  {
    name: "Compare",
    heading: "A gap opens up",
    copy: "At this time of day, a crossing usually takes 8 to 11 minutes. Today’s observations are pulling away from that pattern, even though arrivals are steady.",
    note: "The dashed line shows a typical day.",
  },
  {
    name: "Forecast",
    heading: "How far could the delay grow?",
    copy: "If the current trend continues, the wait could exceed 25 minutes in the next half hour. The range widens as KinesisIQ looks further ahead.",
    note: "The shaded area shows a range of possible waits.",
  },
  {
    name: "Check evidence",
    heading: "Hold the recommendation",
    copy: "One feed reports a lane closure, but its timestamp is missing. Aporia flags the uncertainty. Operators can verify lane status before they decide whether to divert traffic.",
    note: "The delay is observable. Its cause remains unresolved.",
  },
];

const actual = [8, 9, 8, 10, 11, 14, 16, 19, 21];
const baseline = [9, 8, 9, 9, 10, 9, 11, 10, 10, 10, 9, 10, 9];
const points = (minutes: number[]) =>
  minutes.map((m, i) => [40 + i * 36, 222 - 6 * m].join(",")).join(" ");

export function Example() {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  return (
    <section className="kiq-band" aria-label="Illustrative crossing scenario">
      <div className="kiq-wrap kiq-section">
        <Label>Illustrative scenario · Sample data</Label>
        <h2>
          Should we <em>divert traffic?</em>
        </h2>
        <div className="kiq-steps" role="group" aria-label="Select a stage">
          {steps.map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <span>0{i + 1}</span> {name}
            </button>
          ))}
        </div>
        <div className="kiq-split kiq-example">
          <div aria-live="polite" aria-atomic="true">
            <h3>{step.heading}</h3>
            <p>{step.copy}</p>
            <button
              className="kiq-textlink"
              onClick={() => setIndex((index + 1) % steps.length)}
            >
              {index === steps.length - 1 ? "Start again" : "Next stage"}{" "}
              <ArrowRight size={18} />
            </button>
          </div>
          <figure>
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
            <figcaption>{step.note}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
