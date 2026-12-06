import { describe, expect, it } from "vitest";
import { cleanAnswers, compare, orderedItems, scaleItemsFor, scoreValueScale } from "@/lib/valueScale";

const all = (n: number) => Object.fromEntries(scaleItemsFor("waei").map((i) => [i.id, n]));

describe("value scale", () => {
  it("has 18 items per program, interleaved by value", () => {
    const o = orderedItems("tamkeen");
    expect(o).toHaveLength(18);
    expect(o.slice(0, 3).map((i) => i.id)).toEqual(["t1", "t7", "t13"]);
  });
  it("scores reversed items: all 'always' gives 66.7 (4 straight items at 100, 2 reversed at 0)", () => {
    const s = scoreValueScale("waei", all(5));
    expect(s.values.map((v) => v.score)).toEqual([66.7, 66.7, 66.7]);
    expect(s.total).toBe(66.7);
  });
  it("rejects missing or out-of-range answers and drops unknown keys", () => {
    expect(() => cleanAnswers("waei", { w1: 3 })).toThrow();
    expect(() => cleanAnswers("waei", { ...all(3), w2: 6 })).toThrow();
    const c = cleanAnswers("waei", { ...all(3), x99: 5 });
    expect(Object.keys(c)).toHaveLength(18);
  });
  it("compares pre and post per value with change bands", () => {
    const pre = { total: 50, values: [{ value: "أ", score: 40 }, { value: "ب", score: 60 }, { value: "ج", score: 70 }] };
    const post = { total: 58, values: [{ value: "أ", score: 52 }, { value: "ب", score: 66 }, { value: "ج", score: 64 }] };
    const r = compare(pre, post);
    expect(r.rows.map((x) => x.change?.label)).toEqual(["clear_improvement", "slight_improvement", "decline"]);
    expect(r.total.change).toEqual({ delta: 8, label: "slight_improvement" });
    expect(compare(pre, null).total.change).toBeNull();
  });
});
