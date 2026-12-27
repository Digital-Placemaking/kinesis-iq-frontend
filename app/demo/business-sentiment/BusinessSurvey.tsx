"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Download,
  MapPin,
  MessagesSquare,
  Plus,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Trend, Mix, Spark, type Inspect } from "./Charts";
import { FeedbackPreview, Dialog, AddResponse, Responses } from "./Feedback";
import {
  contrasts,
  display,
  districts,
  indicators,
  initialScope,
  measure,
  number,
  period,
  sample,
  scoped,
  sectors,
  signed,
  weekly,
  type ResponseRow,
  type Scope,
} from "./survey";
import s from "./survey.module.css";

const icons = [ClipboardList, ChartNoAxesCombined, TrendingUp, MessagesSquare];
const tabs = ["Overview", "Survey feedback", "Measures"] as const;
type Tab = (typeof tabs)[number];

function Wave() {
  return (
    <svg
      className={s.wave}
      viewBox="0 0 560 180"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Array.from({ length: 32 }, (_, i) => {
        const orange = i > 23;
        return (
          <path
            key={i}
            fill="none"
            stroke={orange ? "#ffab37" : "#6db3ff"}
            opacity={orange ? 0.87 : 0.65}
            strokeDasharray="0.1 7"
            strokeLinecap="round"
            strokeWidth={orange ? 2.25 : 1.8}
            d={
              "M0 " +
              (170 - i * 3) +
              " C185 " +
              (185 + i * 4) +
              " 245 " +
              (-70 + i * 7) +
              " 380 " +
              (83 + i * 2) +
              " S525 " +
              (160 - i * 6) +
              " 590 " +
              (10 + i * 2)
            }
          />
        );
      })}
    </svg>
  );
}

function Briefing({
  rows,
  inspect,
}: {
  rows: ResponseRow[];
  inspect: Inspect;
}) {
  const findings = useMemo(() => contrasts(rows).slice(0, 3), [rows]);
  const [index, setIndex] = useState(0);
  const f = findings[index];
  if (!f)
    return (
      <p className={s.muted}>
        No distinct groups with ten responses on each side of a comparison.
      </p>
    );
  const comparison =
    "Net sentiment was " +
    display(indicators[1], f.inside) +
    " across " +
    number(f.inside.total) +
    " responses and " +
    display(indicators[1], f.outside) +
    " across the other " +
    number(f.outside.total) +
    ".";
  return (
    <section className={s.brief}>
      <Wave />
      <div className={s.insight} aria-live="polite">
        <div className={s.eyebrow}>
          <Sparkles size={16} /> Survey insight
        </div>
        <h2>
          {f.field === "topic"
            ? "Businesses citing " + f.name.toLowerCase()
            : f.name + " businesses"}{" "}
          scored {number(Math.abs(f.gap))} points{" "}
          {f.gap > 0 ? "higher" : "lower"} on sentiment
        </h2>
        <p>{comparison}</p>
        <button
          onClick={() =>
            inspect(
              f.name,
              f.group,
              comparison +
                " This compares a group with the rest of this sample. A difference does not establish a cause.",
            )
          }
        >
          Inspect responses <ArrowRight size={15} />
        </button>
      </div>
      {findings.length > 1 && (
        <div className={s.carousel}>
          <button
            aria-label="Previous insight"
            onClick={() =>
              setIndex((index + findings.length - 1) % findings.length)
            }
          >
            <ChevronLeft size={17} />
          </button>
          {index + 1} / {findings.length}
          <button
            aria-label="Next insight"
            onClick={() => setIndex((index + 1) % findings.length)}
          >
            <ChevronRight size={17} />
          </button>
        </div>
      )}
    </section>
  );
}

function download(scope: Scope, rows: ResponseRow[], prior: ResponseRow[]) {
  const content = {
    simulated: true,
    scope,
    version: 1,
    periods: [rows, prior].map((group, i) => {
      const m = measure(group);
      return {
        ...period(scope.weeks, i),
        measures: m,
        indicators: indicators.map((metric) => ({
          key: metric.key,
          unit: metric.unit,
          formula: metric.formula(m),
          value: metric.read(m),
        })),
        responses: group,
      };
    }),
  };
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(content, null, 2)], { type: "application/json" }),
  );
  a.download = "simulated-business-survey.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export default function BusinessSurvey() {
  const [scope, setScope] = useState(initialScope);
  const [added, setAdded] = useState<ResponseRow[]>([]);
  const [tab, setTab] = useState<Tab>("Overview");
  const [dialog, open] = useState<
    "add" | { title: string; rows: ResponseRow[]; note?: string } | null
  >(null);
  const inspect: Inspect = (title, rows, note) => open({ title, rows, note });
  const data = useMemo(() => {
    const all = [...added, ...sample];
    const rows = scoped(all, scope),
      prior = scoped(all, scope, 1);
    return {
      rows,
      prior,
      m: measure(rows),
      before: measure(prior),
      weeks: weekly(rows, scope.weeks),
      previous: weekly(prior, scope.weeks, 1),
    };
  }, [added, scope]);
  const { rows, prior, m, before, weeks, previous } = data;
  const key = JSON.stringify([scope, added.length]);
  function navigate(t: Tab) {
    setTab(t);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function add(row: Omit<ResponseRow, "id">) {
    setAdded([{ ...row, id: "Demo-" + (added.length + 1) }, ...added]);
    setScope({
      ...scope,
      district: scope.district && row.district,
      sector: scope.sector && row.sector,
    });
    open(null);
  }
  return (
    <div className={s.app}>
      <header className={s.header}>
        <div className={s.wrap}>
          <Link
            className={s.brand}
            href="/demo/index"
            aria-label="KinesisIQ demos"
          >
            <Image
              src="/KiQ Quantum Logo Final Black Circle Transparent.png"
              alt=""
              width={45}
              height={45}
              priority
            />
            <strong>
              Kinesis<span>IQ</span>
            </strong>
          </Link>
          <nav aria-label="Business survey">
            {tabs.map((t) => (
              <button
                key={t}
                aria-current={tab === t ? "page" : undefined}
                onClick={() => navigate(t)}
              >
                {t}
              </button>
            ))}
          </nav>
          <div className={s.actions}>
            <span className={s.badge}>
              <i />
              Simulated data
            </span>
            <button className={s.primary} onClick={() => open("add")}>
              <Plus size={17} />
              Add response
            </button>
          </div>
        </div>
      </header>
      <main className={s.wrap}>
        <div className={s.toolbar}>
          <div>
            <h1>{tab === "Overview" ? "Business sentiment" : tab}</h1>
            <p className={s.muted}>
              Toronto business survey · {period(scope.weeks).title}
            </p>
          </div>
          <div className={s.filters}>
            <label>
              <MapPin />
              <select
                aria-label="District"
                value={scope.district}
                onChange={(e) =>
                  setScope({ ...scope, district: e.target.value })
                }
              >
                <option value="">All districts</option>
                {districts.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              <ChevronDown />
            </label>
            <label>
              <BriefcaseBusiness />
              <select
                aria-label="Sector"
                value={scope.sector}
                onChange={(e) => setScope({ ...scope, sector: e.target.value })}
              >
                <option value="">All sectors</option>
                {sectors.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
              <ChevronDown />
            </label>
            <label>
              <CalendarDays />
              <select
                aria-label="Survey period"
                value={scope.weeks}
                onChange={(e) =>
                  setScope({ ...scope, weeks: Number(e.target.value) })
                }
              >
                {[4, 8, 12].map((x) => (
                  <option key={x} value={x}>
                    Last {x} weeks
                  </option>
                ))}
              </select>
              <ChevronDown />
            </label>
          </div>
        </div>
        {added.length > 0 && (
          <div className={s.notice} role="status">
            {added.length} local {added.length === 1 ? "response" : "responses"}{" "}
            added to the demo.
            <button className={s.link} onClick={() => setAdded([])}>
              <RotateCcw size={14} />
              Reset demo
            </button>
          </div>
        )}
        {tab === "Overview" ? (
          <>
            <Briefing key={key} rows={rows} inspect={inspect} />
            <div className={s.metrics}>
              {indicators.map((metric, i) => {
                const Icon = icons[i];
                const a = metric.read(m),
                  b = metric.read(before);
                const count = !metric.unit;
                const change =
                  a == null || b == null || (count && !b)
                    ? null
                    : count
                      ? ((a - b) * 100) / b
                      : a - b;
                const tone =
                  change === null || Math.abs(change) < 0.05 || count
                    ? "flat"
                    : change > 0
                      ? "up"
                      : "down";
                const formula = metric.formula(m);
                return (
                  <button
                    key={metric.key}
                    className={s.metric + " " + s[tone]}
                    onClick={() =>
                      inspect(
                        metric.title,
                        metric.key === "written"
                          ? rows.filter((r) => r.comment)
                          : rows,
                        metric.explain + " " + formula + ".",
                      )
                    }
                  >
                    <span className={s.caption}>
                      <Icon size={17} />
                      {metric.title}
                      <ChevronRight size={15} />
                    </span>
                    <span className={s.big}>
                      {display(metric, m)}
                      {metric.key === "net" && <small> pts</small>}
                    </span>
                    <Spark
                      weeks={weeks}
                      metric={metric}
                      color={
                        tone === "flat"
                          ? "#2453d1"
                          : tone === "up"
                            ? "#079373"
                            : "#dd5546"
                      }
                    />
                    <span className={s.delta}>
                      <b>
                        {change === null
                          ? "—"
                          : signed(change) +
                            (count
                              ? "%"
                              : metric.key === "growth"
                                ? " pp"
                                : " pts")}
                      </b>{" "}
                      vs prior {scope.weeks} weeks
                    </span>
                  </button>
                );
              })}
            </div>
            <div className={s.charts}>
              <Trend weeks={weeks} previous={previous} inspect={inspect} />
              <Mix rows={rows} inspect={inspect} />
            </div>
            <FeedbackPreview
              rows={rows}
              inspect={inspect}
              browse={() => navigate("Survey feedback")}
            />
          </>
        ) : tab === "Survey feedback" ? (
          <section className={s.card}>
            <h2>Survey responses</h2>
            <Responses key={key} rows={rows} />
          </section>
        ) : (
          <>
            <section className={s.card}>
              <div className={s.between}>
                <h2>Indicator calculations</h2>
                <button
                  className={s.link}
                  onClick={() => download(scope, rows, prior)}
                >
                  <Download size={16} />
                  Download evidence JSON
                </button>
              </div>
              <p className={s.muted}>
                Previous period · {period(scope.weeks, 1).title}. Both periods
                use the same district and sector filters.
              </p>
              {indicators.map((metric) => (
                <div className={s.definition} key={metric.key}>
                  <div>
                    <h3>{metric.title}</h3>
                    <p>{metric.explain}</p>
                  </div>
                  {[m, before].map((v, i) => (
                    <button
                      key={i}
                      onClick={() =>
                        inspect(
                          metric.title + " · " + period(scope.weeks, i).title,
                          i ? prior : rows,
                          metric.formula(v),
                        )
                      }
                    >
                      <small>{i ? "Previous" : "Current"}</small>
                      <b>
                        {display(metric, v)} <ChevronRight size={15} />
                      </b>
                      <span>{metric.formula(v)}</span>
                    </button>
                  ))}
                </div>
              ))}
            </section>
            <section className={s.card}>
              <h2>Survey measures</h2>
              <p className={s.muted}>
                Each response has a single sentiment, outlook and primary topic.
                Comments are optional.
              </p>
              <div className={s.raw}>
                {Object.entries(m).map(([name, value]) => (
                  <div key={name}>
                    {name}
                    <b>{number(value)}</b>
                  </div>
                ))}
              </div>
              <h3>How the briefing works</h3>
              <p className={s.muted}>
                We compare each district, sector and topic with the remaining
                responses. A one-level regression tree ranks the splits by how
                much variation in sentiment they explain. Each side needs at
                least ten responses. The three highest ranked differences appear
                on the overview. These comparisons describe the simulated sample
                only.
              </p>
            </section>
          </>
        )}
        <footer className={s.between}>
          <span>KinesisIQ · Simulated survey data</span>
          <Link href="/demo/index">
            All demos <ArrowRight size={14} />
          </Link>
        </footer>
      </main>
      {dialog && (
        <Dialog
          title={dialog === "add" ? "Add a survey response" : dialog.title}
          close={() => open(null)}
        >
          {dialog === "add" ? (
            <AddResponse scope={scope} save={add} />
          ) : (
            <>
              {dialog.note && <p className={s.muted}>{dialog.note}</p>}
              <Responses rows={dialog.rows} />
            </>
          )}
        </Dialog>
      )}
    </div>
  );
}
