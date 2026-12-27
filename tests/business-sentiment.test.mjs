import test from "node:test";
import assert from "node:assert/strict";
import {
  sample,
  generate,
  districts,
  sectors,
  measure,
  scoped,
  period,
  weekly,
  indicators,
  initialScope,
  contrasts,
} from "../app/demo/business-sentiment/survey.ts";

test("All survey windows have distinct prior periods and every weekly sample reconciles", () => {
  assert.deepEqual(generate(), sample);
  assert.equal(new Set(sample.map((r) => r.id)).size, sample.length);
  for (const district of ["", ...districts])
    for (const sector of ["", ...sectors])
      for (const weeks of [4, 8, 12]) {
        const scope = { district, sector, weeks };
        assert.ok(period(weeks, 1).end < period(weeks).start);
        for (const back of [0, 1]) {
          const rows = scoped(sample, scope, back);
          assert.ok(rows.length);
          assert.ok(
            rows.every(
              (r) =>
                (!district || r.district === district) &&
                (!sector || r.sector === sector),
            ),
          );
          const groups = weekly(rows, weeks, back);
          assert.equal(groups.length, weeks);
          assert.deepEqual(
            new Set(groups.flatMap((g) => g.rows)),
            new Set(rows),
          );
          const m = measure(rows);
          assert.equal(m.total, m.positive + m.negative + m.neutral);
        }
      }
});

test("New answers change indicators, blank comments do not count, missing rates stay absent", () => {
  const rows = ["Positive", "Neutral", "Negative"].map((feeling, i) => ({
    ...sample[i],
    feeling,
    outlook: "Grow",
    comment: " ",
  }));
  const values = (rs) => indicators.map((m) => m.read(measure(rs)));
  assert.deepEqual(values([]), [0, null, null, 0]);
  assert.deepEqual(values(rows), [3, 0, 100, 0]);
  assert.deepEqual(
    values([...rows, { ...rows[0], comment: "Better", outlook: "Decline" }]),
    [4, 25, 75, 1],
  );
});

test("Insights compare supported groups with their complement inside the selected scope", () => {
  const current = scoped(sample, initialScope);
  const rankings = contrasts(current);
  assert.ok(rankings.length >= 3);
  for (const [i, f] of rankings.entries()) {
    assert.ok(i === 0 || rankings[i - 1].gain >= f.gain);
    assert.equal(f.inside.total + f.outside.total, current.length);
    assert.ok(f.group.every((row) => row[f.field] === f.name));
    assert.equal(
      f.gap,
      indicators[1].read(f.inside) - indicators[1].read(f.outside),
    );
  }
  assert.deepEqual(contrasts(current.slice(0, 19)), []);
});
