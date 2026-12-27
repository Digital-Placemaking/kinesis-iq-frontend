import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  feelings,
  indicators,
  display,
  label,
  number,
  measure,
  weekly,
  type Metric,
  type ResponseRow,
} from "./survey";
import s from "./survey.module.css";

export type Inspect = (
  title: string,
  rows: ResponseRow[],
  note?: string,
) => void;
type Weeks = ReturnType<typeof weekly>;
export function Spark({
  weeks,
  metric,
  color,
}: {
  weeks: Weeks;
  metric: Metric;
  color: string;
}) {
  const values = weeks.map((w) => metric.read(w.values));
  const valid = values.filter((v) => v !== null);
  const min = Math.min(...valid),
    range = Math.max(...valid) - min;
  const line = values
    .map((v, i) =>
      v === null
        ? ""
        : (i === 0 || values[i - 1] === null ? "M" : "L") +
          ((i * 94) / (values.length - 1)).toFixed(1) +
          "," +
          (range ? 31 - ((v - min) * 26) / range : 17).toFixed(1),
    )
    .join(" ");
  return (
    <svg viewBox="0 0 94 38" aria-hidden="true" className={s.spark}>
      <defs>
        <linearGradient id={metric.key} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".2" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {valid.length === values.length && (
        <path d={line + " L94,38 L0,38 Z"} fill={"url(#" + metric.key + ")"} />
      )}
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Trend({
  weeks,
  previous,
  inspect,
}: {
  weeks: Weeks;
  previous: Weeks;
  inspect: Inspect;
}) {
  const [metric, setMetric] = useState<Metric>(indicators[1]);
  const [compare, toggle] = useState(true);
  const points = weeks.map((w, i) => ({
    label: label(w.start),
    current: metric.read(w.values),
    prior: metric.read(previous[i].values),
    week: w,
    previous: previous[i],
  }));
  const format = (v: number) => number(v) + (metric.unit === "%" ? "%" : "");
  return (
    <section className={s.card}>
      <div className={s.between}>
        <h2>Weekly trend</h2>
        <select
          className={s.compact}
          aria-label="Trend indicator"
          value={metric.key}
          onChange={(e) =>
            setMetric(indicators.find((m) => m.key === e.target.value)!)
          }
        >
          {indicators.map((m) => (
            <option key={m.key} value={m.key}>
              {m.title}
            </option>
          ))}
        </select>
      </div>
      <div className={s.legend}>
        <span>
          <i />
          Selected period
        </span>
        <button aria-pressed={compare} onClick={() => toggle(!compare)}>
          <i />
          Previous period
        </button>
      </div>
      <div className={s.graph}>
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart
            data={points}
            margin={{ left: -19, right: 20, top: 10, bottom: 0 }}
            onClick={(chart) => {
              const p = points[Number(chart?.activeTooltipIndex)];
              if (p)
                inspect(
                  p.week.title,
                  p.week.rows,
                  metric.title + " · " + metric.formula(p.week.values),
                );
            }}
          >
            <defs>
              <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#164ede" stopOpacity=".19" />
                <stop offset="1" stopColor="#164ede" stopOpacity=".01" />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              stroke="#dfe5f0"
              strokeDasharray="3 4"
            />
            <XAxis
              dataKey="label"
              tick={{ fill: "#67758c", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickMargin={10}
              minTickGap={16}
              interval="preserveStartEnd"
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#67758c", fontSize: 11 }}
              tickFormatter={format}
              domain={["auto", "auto"]}
              allowDecimals={false}
            />
            <Tooltip
              isAnimationActive={false}
              cursor={{ stroke: "#7185ad", strokeDasharray: "3 3" }}
              content={({ active, payload }) => {
                const p = payload?.[0]?.payload as
                  (typeof points)[number] | undefined;
                return active && p ? (
                  <div className={s.tip}>
                    <strong>{metric.title}</strong>
                    <p>
                      {p.week.title} · {display(metric, p.week.values)}
                    </p>
                    {compare && (
                      <p>
                        {p.previous.title} ·{" "}
                        {display(metric, p.previous.values)}
                      </p>
                    )}
                    <small>Click to see responses</small>
                  </div>
                ) : null;
              }}
            />
            {compare && (
              <Area
                dataKey="prior"
                type="monotone"
                stroke="#95a4c0"
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="none"
                isAnimationActive={false}
              />
            )}
            <Area
              dataKey="current"
              type="monotone"
              stroke="#1144ce"
              strokeWidth={3}
              fill="url(#area)"
              dot={{ r: 3.6, strokeWidth: 2, fill: "white" }}
              activeDot={{ r: 5 }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <details>
        <summary>View weekly values</summary>
        <div className={s.weekTable}>
          {points.map((p) => (
            <button
              key={p.week.start}
              onClick={() =>
                inspect(
                  p.week.title,
                  p.week.rows,
                  metric.formula(p.week.values),
                )
              }
            >
              <span>{p.week.title}</span>
              <strong>{display(metric, p.week.values)}</strong>
              {compare && (
                <span>Prior · {display(metric, p.previous.values)}</span>
              )}
            </button>
          ))}
        </div>
      </details>
    </section>
  );
}

export function Mix({
  rows,
  inspect,
}: {
  rows: ResponseRow[];
  inspect: Inspect;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const m = measure(rows);
  const counts = [m.positive, m.neutral, m.negative];
  const colors = ["#0a997b", "#a8b7d1", "#e8675c"];
  const parts = feelings.map((feeling, i) => ({
    feeling,
    color: colors[i],
    count: counts[i],
    percent: (counts[i] * 100) / m.total,
    offset: (counts.slice(0, i).reduce((a, b) => a + b, 0) * 100) / m.total,
    open: () =>
      inspect(
        feeling + " responses",
        rows.filter((r) => r.feeling === feeling),
        number(counts[i]) + " of " + number(m.total) + " responses",
      ),
  }));
  return (
    <section className={s.card}>
      <h2>Sentiment mix</h2>
      <p className={s.muted}>
        How do you feel about current business conditions?
      </p>
      <div className={s.mix}>
        <div className={s.ring}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            {parts
              .filter((p) => p.count)
              .map((p) => (
                <circle
                  key={p.feeling}
                  cx="60"
                  cy="60"
                  r="50"
                  pathLength="100"
                  fill="none"
                  transform="rotate(-90 60 60)"
                  stroke={p.color}
                  strokeWidth={hover === feelings.indexOf(p.feeling) ? 16 : 13}
                  strokeDasharray={
                    Math.max(p.percent * 0.7, p.percent - 0.65) + " 100"
                  }
                  strokeDashoffset={-p.offset}
                  onClick={p.open}
                  onMouseEnter={() => setHover(feelings.indexOf(p.feeling))}
                  onMouseLeave={() => setHover(null)}
                />
              ))}
          </svg>
          <div>
            <b>
              {hover === null
                ? number(m.total)
                : number(parts[hover].percent) + "%"}
            </b>
            {hover === null ? "Responses" : feelings[hover]}
          </div>
        </div>
        <div className={s.keys}>
          {parts.map((p, i) => (
            <button
              key={p.feeling}
              disabled={!p.count}
              onClick={p.open}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              <span>
                <i style={{ background: p.color }} />
                {p.feeling}
              </span>
              <b>{number(p.percent)}%</b>
              <small>{number(p.count)} responses</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
