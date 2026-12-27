// A fixed survey close makes every demo reproducible, including its comparison period.
const close = Date.UTC(2026, 11, 26);
const day = 86400000;
export const districts = ["Downtown", "North York", "Scarborough", "Etobicoke"];
export const sectors = ["Retail", "Hospitality", "Services", "Manufacturing"];
export const topics = [
  "Foot traffic",
  "Operating costs",
  "Staffing",
  "Local events",
  "Access & parking",
  "Customer demand",
];
export const feelings = ["Positive", "Neutral", "Negative"] as const;
export const outlooks = ["Grow", "Stay flat", "Decline"] as const;
export type Feeling = (typeof feelings)[number];
export type ResponseRow = {
  id: string;
  date: string;
  district: string;
  sector: string;
  feeling: Feeling;
  outlook: (typeof outlooks)[number];
  topic: string;
  comment: string;
};
export type Scope = { weeks: number; district: string; sector: string };
export const initialScope: Scope = { weeks: 12, district: "", sector: "" };
export const isoDay = (ago: number) =>
  new Date(close - ago * day).toISOString().slice(0, 10);
export function label(date: string, year = false) {
  return new Date(date).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    ...(year ? { year: "numeric" } : {}),
  });
}
export function period(weeks: number, back = 0) {
  const offset = back * weeks * 7;
  const start = isoDay(offset + weeks * 7 - 1),
    end = isoDay(offset);
  return {
    start,
    end,
    title:
      label(start, start.slice(0, 4) !== end.slice(0, 4)) +
      " – " +
      label(end, true),
  };
}

// Fixtures are respondent-level answers. All counts, trends and comparisons
// below are recalculated from these rows, including local additions.
const quotes: Record<string, string[][]> = {
  "Foot traffic": [
    [
      "More people stop in on their way home now.",
      "The new bus stop has brought us more walk-ins.",
      "Saturday mornings are busy again.",
    ],
    [
      "Weekends are steady, but weekdays are quiet.",
      "We see the same familiar faces most days.",
    ],
    [
      "There are fewer people on this block after lunch.",
      "Walk-ins dropped when the sidewalk work started.",
    ],
  ],
  "Operating costs": [
    [
      "Our new supply contract has made costs predictable.",
      "Lower utility bills left room to replace equipment.",
    ],
    [
      "Rent is steady for now, but the lease is up soon.",
      "We are breaking even on the new prices.",
    ],
    [
      "Our rent went up again and we have little room to raise prices.",
      "Higher delivery charges are eating into our margins.",
      "Insurance and utilities are stretching the budget.",
    ],
  ],
  Staffing: [
    [
      "The new hires can finally cover the evening shift.",
      "Our team has stayed together through the busy season.",
    ],
    [
      "We can cover weekdays but have little flexibility.",
      "We have enough staff for the current workload.",
    ],
    [
      "We still need someone for the closing shift.",
      "Training new people every month takes us away from customers.",
    ],
  ],
  "Local events": [
    [
      "The weekend market introduced us to new customers.",
      "Visitors from the festival have come back twice.",
      "The street fair brought orders from outside the neighbourhood.",
    ],
    [
      "Event days are busy but the next day is usually slow.",
      "Most visitors came to browse.",
    ],
    [
      "Street closures on event days kept regulars away.",
      "The event schedule clashes with deliveries.",
    ],
  ],
  "Access & parking": [
    [
      "The new loading zone has made deliveries much easier.",
      "More customers arrive by bike now that there are racks.",
    ],
    [
      "Morning deliveries are easy enough, afternoons less so.",
      "Most of our customers arrive on transit.",
    ],
    [
      "Customers keep asking where they can park for a short visit.",
      "There is nowhere nearby to unload supplies.",
    ],
  ],
  "Customer demand": [
    [
      "We booked more repeat orders this month.",
      "Customers are asking for larger orders again.",
      "Our referrals have picked up over the past few weeks.",
    ],
    [
      "The number of orders is steady, but the mix has changed.",
      "Our regulars are spending about the same.",
    ],
    [
      "Customers are postponing larger purchases.",
      "Several regulars have scaled back their orders.",
    ],
  ],
};
export function generate() {
  let seed = 7126;
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const pick = <T>(options: readonly T[]) =>
    options[Math.floor(random() * options.length)];
  const rows: ResponseRow[] = [];
  for (let ago = 0; ago < 24 * 7; ago++) {
    const week = Math.floor(ago / 7);
    const volume = 13 + Math.floor(random() * 10) + (week < 12 ? 3 : 0);
    for (let n = 0; n < volume; n++) {
      const district = pick(districts),
        sector = pick(sectors);
      const topic = pick([
        ...topics,
        "Operating costs",
        "Customer demand",
        "Foot traffic",
      ]);
      const topicEffect =
        [0.1, -0.25, -0.03, 0.15, -0.16, 0.1][topics.indexOf(topic)] +
        (sector === "Hospitality" && topic === "Staffing" ? -0.32 : 0) +
        (district === "North York" && topic === "Access & parking" ? -0.23 : 0);
      const rate =
        0.49 +
        topicEffect +
        (district === "Downtown" ? 0.055 : 0) +
        (sector === "Retail" ? 0.04 : 0) +
        0.075 * Math.cos(week * 1.36) +
        0.06 * Math.sin(week * 0.8) +
        (week < 12 ? 0.12 : 0);
      const roll = random();
      const feeling = feelings[roll < rate ? 0 : roll < rate + 0.235 ? 1 : 2];
      const future = random();
      const grow =
        feeling === "Positive" ? 0.79 : feeling === "Neutral" ? 0.4 : 0.17;
      rows.push({
        id: "B-" + String(5001 + rows.length),
        date: isoDay(ago),
        district,
        sector,
        topic,
        feeling,
        outlook: outlooks[future < grow ? 0 : future < grow + 0.32 ? 1 : 2],
        comment:
          random() < 0.54 ? pick(quotes[topic][feelings.indexOf(feeling)]) : "",
      });
    }
  }
  return rows;
}
export const sample = generate();
export function scoped(rows: ResponseRow[], scope: Scope, back = 0) {
  const { start, end } = period(scope.weeks, back);
  return rows.filter(
    (r) =>
      r.date >= start &&
      r.date <= end &&
      (!scope.district || r.district === scope.district) &&
      (!scope.sector || r.sector === scope.sector),
  );
}
export function measure(rows: ResponseRow[]) {
  return {
    total: rows.length,
    positive: rows.filter((r) => r.feeling === "Positive").length,
    neutral: rows.filter((r) => r.feeling === "Neutral").length,
    negative: rows.filter((r) => r.feeling === "Negative").length,
    growth: rows.filter((r) => r.outlook === "Grow").length,
    written: rows.filter((r) => r.comment.trim()).length,
  };
}
type Measures = ReturnType<typeof measure>;
export const indicators = [
  {
    key: "responses",
    title: "Survey responses",
    unit: "",
    explain: "Number of submitted surveys. Each response counts once.",
    formula: (m: Measures) => m.total + " submissions",
    read: (m: Measures) => m.total,
  },
  {
    key: "net",
    title: "Net sentiment",
    unit: " pts",
    explain:
      "Positive share minus negative share, from −100 to +100. Neutral responses stay in the denominator.",
    formula: (m: Measures) =>
      "(" +
      m.positive +
      " positive − " +
      m.negative +
      " negative) ÷ " +
      m.total +
      " × 100",
    read: (m: Measures) =>
      m.total ? (100 * (m.positive - m.negative)) / m.total : null,
  },
  {
    key: "growth",
    title: "Growth outlook",
    unit: "%",
    explain: "Share expecting sales to grow over the next three months.",
    formula: (m: Measures) =>
      m.growth + " expecting growth ÷ " + m.total + " × 100",
    read: (m: Measures) => (m.total ? (100 * m.growth) / m.total : null),
  },
  {
    key: "written",
    title: "Written feedback",
    unit: "",
    explain:
      "Responses that include a written comment. Blank comments are excluded.",
    formula: (m: Measures) =>
      m.written + " comments from " + m.total + " surveys",
    read: (m: Measures) => m.written,
  },
] as const;
export type Metric = (typeof indicators)[number];
export const number = (n: number) =>
  n.toLocaleString("en-CA", { maximumFractionDigits: 1 });
export const signed = (n: number) =>
  (n >= 0.05 ? "+" : "") + number(Math.abs(n) < 0.05 ? 0 : n);
export function display(metric: Metric, m: Measures) {
  const value = metric.read(m);
  if (value === null) return "—";
  return metric.key === "net" ? signed(value) : number(value) + metric.unit;
}
export function weekly(rows: ResponseRow[], weeks: number, back = 0) {
  return Array.from({ length: weeks }, (_, i) => {
    const p = period(1, back * weeks + weeks - i - 1);
    const group = rows.filter((r) => r.date >= p.start && r.date <= p.end);
    return { ...p, rows: group, values: measure(group) };
  });
}

// Fit a single regression-tree split to sentiment (-1, 0, +1). Rank the
// supported groups by the reduction in squared error against the parent mean.
export function contrasts(rows: ResponseRow[]) {
  const score = indicators[1].read;
  const result = [];
  for (const field of ["district", "sector", "topic"] as const) {
    for (const name of new Set(rows.map((r) => r[field]))) {
      const group = rows.filter((r) => r[field] === name);
      const rest = rows.filter((r) => r[field] !== name);
      if (Math.min(group.length, rest.length) < 10) continue;
      const inside = measure(group),
        outside = measure(rest);
      const gap = score(inside)! - score(outside)!;
      if (Math.abs(gap) < 0.05) continue;
      const gain = ((group.length * rest.length) / rows.length) * gap * gap;
      result.push({ field, name, group, inside, outside, gap, gain });
    }
  }
  return result.sort((a, b) => b.gain - a.gain);
}
