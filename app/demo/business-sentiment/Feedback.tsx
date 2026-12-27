import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";
import {
  districts,
  feelings,
  isoDay,
  label,
  measure,
  number,
  outlooks,
  sectors,
  topics,
  type ResponseRow,
  type Scope,
} from "./survey";
import type { Inspect } from "./Charts";
import s from "./survey.module.css";

export function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const modal = ref.current!;
    modal.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      modal.close();
      document.body.style.overflow = old;
    };
  }, []);
  return (
    <dialog
      className={s.dialog}
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div>
        <div className={s.between}>
          <h2 id="dialog-title">{title}</h2>
          <button className={s.iconBtn} onClick={close} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function AddResponse({
  scope,
  save,
}: {
  scope: Scope;
  save: (row: Omit<ResponseRow, "id">) => void;
}) {
  return (
    <form
      className={s.form}
      onSubmit={(e) => {
        e.preventDefault();
        const fields = new FormData(e.currentTarget);
        save({
          date: isoDay(0),
          district: String(fields.get("district")),
          sector: String(fields.get("sector")),
          topic: String(fields.get("topic")),
          feeling: fields.get("feeling") as ResponseRow["feeling"],
          outlook: fields.get("outlook") as ResponseRow["outlook"],
          comment: String(fields.get("comment")).trim(),
        });
      }}
    >
      <p className={s.muted}>
        Try the survey as a business owner. Your response stays in this tab
        until you reset or reload the demo.
      </p>
      <div className={s.pair}>
        <label>
          District
          <select name="district" defaultValue={scope.district || districts[0]}>
            {districts.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Sector
          <select name="sector" defaultValue={scope.sector || sectors[0]}>
            {sectors.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <fieldset>
        <legend>How do you feel about current business conditions?</legend>
        <div className={s.radios}>
          {feelings.map((x) => (
            <label key={x}>
              <input name="feeling" type="radio" value={x} required />
              {x}
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        What will sales do over the next three months?
        <select name="outlook" required defaultValue="">
          <option value="" disabled>
            Select an outlook
          </option>
          {outlooks.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        What matters most to your business?
        <select name="topic" required defaultValue="">
          <option value="" disabled>
            Select a topic
          </option>
          {topics.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        Written feedback (optional)
        <textarea
          name="comment"
          maxLength={360}
          rows={3}
          placeholder="Share an example from your business…"
        />
      </label>
      <button className={s.primary}>
        <Check size={16} />
        Add to demo
      </button>
    </form>
  );
}

function Row({ row, brief = false }: { row: ResponseRow; brief?: boolean }) {
  return (
    <article className={s.row}>
      <div className={s.between}>
        <div>
          <span className={s[row.feeling]}>{row.feeling}</span>{" "}
          <strong>{row.topic}</strong>
        </div>
        <small>{label(row.date)}</small>
      </div>
      {row.comment && <p>“{row.comment}”</p>}
      <small>
        {row.sector} · {row.district}
        {!brief && " · Sales outlook — " + row.outlook + " · " + row.id}
      </small>
    </article>
  );
}

export function Responses({ rows }: { rows: ResponseRow[] }) {
  const [feeling, setFeeling] = useState(""),
    [topic, setTopic] = useState(""),
    [search, setSearch] = useState(""),
    [page, setPage] = useState(0),
    [written, setWritten] = useState(false);
  const filtered = rows.filter(
    (r) =>
      (!feeling || r.feeling === feeling) &&
      (!topic || r.topic === topic) &&
      (!written || r.comment) &&
      [r.comment, r.id, r.district, r.sector, r.topic]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const size = 6;
  const pages = Math.ceil(filtered.length / size);
  return (
    <div className={s.responses}>
      <div className={s.tools} onChange={() => setPage(0)}>
        <label>
          <Search size={16} />
          <input
            aria-label="Search feedback"
            placeholder="Search feedback"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <select
          aria-label="Filter sentiment"
          value={feeling}
          onChange={(e) => setFeeling(e.target.value)}
        >
          <option value="">All sentiments</option>
          {feelings.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
        <select
          aria-label="Filter topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          <option value="">All topics</option>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <label>
          <input
            type="checkbox"
            checked={written}
            onChange={(e) => setWritten(e.target.checked)}
          />{" "}
          Comments only
        </label>
      </div>
      <div className={s.between}>
        <p role="status" className={s.muted}>
          {filtered.length
            ? number(page * size + 1) +
              "–" +
              number(Math.min(filtered.length, (page + 1) * size)) +
              " of " +
              number(filtered.length) +
              " responses"
            : "No matching responses. Try another filter."}
        </p>
        {pages > 1 && (
          <div className={s.actions}>
            <button
              aria-label="Previous responses"
              className={s.iconBtn}
              disabled={!page}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              aria-label="Next responses"
              className={s.iconBtn}
              disabled={page >= pages - 1}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
      {filtered.slice(page * size, (page + 1) * size).map((r) => (
        <Row key={r.id} row={r} />
      ))}
    </div>
  );
}

export function FeedbackPreview({
  rows,
  inspect,
  browse,
}: {
  rows: ResponseRow[];
  inspect: Inspect;
  browse: () => void;
}) {
  const groups = topics
    .map((name) => ({ name, rows: rows.filter((r) => r.topic === name) }))
    .filter((g) => g.rows.length)
    .sort((a, b) => b.rows.length - a.rows.length);
  const preview = rows.filter((r) => r.comment).slice(0, 3);
  return (
    <div className={s.bottom}>
      <section className={s.card}>
        <h2>Top survey topics</h2>
        <p className={s.muted}>What matters most to your business?</p>
        <div className={s.topicList}>
          {groups.map((g) => {
            const m = measure(g.rows);
            return (
              <button
                key={g.name}
                onClick={() =>
                  inspect(
                    g.name,
                    g.rows,
                    number(m.total) +
                      " businesses chose this as their main topic.",
                  )
                }
              >
                <span>{g.name}</span>
                <span className={s.track}>
                  {[m.positive, m.neutral, m.negative].map((v, i) => (
                    <i
                      key={i}
                      style={{ width: (v * 100) / groups[0].rows.length + "%" }}
                    />
                  ))}
                </span>
                <b>{number(m.total)}</b>
                <ChevronRight size={15} />
              </button>
            );
          })}
        </div>
        <div className={s.keyLabels}>
          {feelings.map((f) => (
            <span key={f}>
              <i />
              {f}
            </span>
          ))}
        </div>
      </section>
      <section className={s.card}>
        <div className={s.between}>
          <h2>Recent feedback</h2>
          <button className={s.link} onClick={browse}>
            View all <ArrowRight size={15} />
          </button>
        </div>
        {preview.length ? (
          preview.map((row) => <Row key={row.id} row={row} brief />)
        ) : (
          <p>No comments for these filters.</p>
        )}
      </section>
    </div>
  );
}
