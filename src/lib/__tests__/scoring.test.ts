import { describe, expect, it } from "vitest";
import { diagnosticItems, valueScaleItems } from "@/content/assessments";
import { ageOn, changeFor, diagnose, levelFor, scaleScore, versionForAge } from "../scoring";

function answerAll(ids: string[], v: number) {
  return Object.fromEntries(ids.map((id) => [id, v]));
}
const allDiagIds = Object.values(diagnosticItems).flat().map((i) => i.id);

describe("item counts", () => {
  it("has 5 diagnostic items per program (15 total)", () => {
    for (const items of Object.values(diagnosticItems)) expect(items).toHaveLength(5);
    expect(new Set(allDiagIds).size).toBe(15);
  });
  it("has 3 values x 6 items per program, 2 reversed each", () => {
    for (const values of Object.values(valueScaleItems)) {
      expect(values).toHaveLength(3);
      for (const v of values) {
        expect(v.items).toHaveLength(6);
        expect(v.items.filter((i) => i.reverse)).toHaveLength(2);
      }
    }
  });
});

describe("scaleScore", () => {
  it("maps all 'دائمًا' on normal items to 100 and reverse items flip", () => {
    const items = valueScaleItems.waei[0].items;
    const answers = Object.fromEntries(items.map((i) => [i.id, i.reverse ? 1 : 5]));
    expect(scaleScore(items, answers)).toBe(100);
    const worst = Object.fromEntries(items.map((i) => [i.id, i.reverse ? 5 : 1]));
    expect(scaleScore(items, worst)).toBe(0);
  });
  it("throws on a missing answer", () => {
    expect(() => scaleScore(valueScaleItems.waei[0].items, {})).toThrow();
  });
});

describe("levels", () => {
  it("uses 50 and 75 as cut points", () => {
    expect(levelFor(49.9)).toBe("needs_support");
    expect(levelFor(50)).toBe("average");
    expect(levelFor(74.9)).toBe("average");
    expect(levelFor(75)).toBe("good");
  });
});

describe("version by age", () => {
  it("parent for 8–11, self for 12–16, none outside", () => {
    expect(versionForAge(7)).toBeNull();
    expect(versionForAge(8)).toBe("parent");
    expect(versionForAge(11)).toBe("parent");
    expect(versionForAge(12)).toBe("self");
    expect(versionForAge(16)).toBe("self");
    expect(versionForAge(17)).toBeNull();
  });
  it("computes age before and after the birthday", () => {
    expect(ageOn(new Date(2014, 5, 10), new Date(2026, 5, 9))).toBe(11);
    expect(ageOn(new Date(2014, 5, 10), new Date(2026, 5, 10))).toBe(12);
  });
});

describe("diagnose", () => {
  it("recommends the area with the highest need", () => {
    const a = answerAll(allDiagIds, 1);
    // high need in ittizan: normal items 5, reverse item 1
    for (const it of diagnosticItems.ittizan) a[it.id] = it.reverse ? 1 : 5;
    for (const it of diagnosticItems.waei) if (it.reverse) a[it.id] = 5;
    for (const it of diagnosticItems.tamkeen) if (it.reverse) a[it.id] = 5;
    const r = diagnose(diagnosticItems, a);
    expect(r.recommended).toEqual(["ittizan"]);
    expect(r.needScores.ittizan).toBe(100);
  });

  it("breaks a near-tie by counting strong items", () => {
    const a: Record<string, number> = {};
    // waei: 5,5,4,3 + reverse 3 (=3) -> mean 4 -> 75, strong items 3
    const w = diagnosticItems.waei;
    a[w[0].id] = 5; a[w[1].id] = 5; a[w[2].id] = 4; a[w[3].id] = 3; a[w[4].id] = 3;
    // tamkeen: 4,4,4,4 + reverse 2 (=4) -> mean 4 -> 75, strong items 5
    for (const it of diagnosticItems.tamkeen) a[it.id] = it.reverse ? 2 : 4;
    for (const it of diagnosticItems.ittizan) a[it.id] = it.reverse ? 5 : 1;
    const r = diagnose(diagnosticItems, a);
    expect(Math.abs(r.needScores.tamkeen - r.needScores.waei)).toBeLessThan(5);
    expect(r.recommended).toEqual(["tamkeen"]);
  });

  it("recommends two programs when still tied", () => {
    const a: Record<string, number> = {};
    for (const it of diagnosticItems.waei) a[it.id] = it.reverse ? 2 : 4;
    for (const it of diagnosticItems.tamkeen) a[it.id] = it.reverse ? 2 : 4;
    for (const it of diagnosticItems.ittizan) a[it.id] = it.reverse ? 5 : 1;
    const r = diagnose(diagnosticItems, a);
    expect(r.recommended.sort()).toEqual(["tamkeen", "waei"]);
  });

  it("flags all-low results", () => {
    const a: Record<string, number> = {};
    for (const it of Object.values(diagnosticItems).flat()) a[it.id] = it.reverse ? 5 : 1;
    expect(diagnose(diagnosticItems, a).allLow).toBe(true);
  });
});

describe("pre/post change", () => {
  it("labels change by the approved bands", () => {
    expect(changeFor(50, 60).label).toBe("clear_improvement");
    expect(changeFor(50, 55).label).toBe("slight_improvement");
    expect(changeFor(50, 54).label).toBe("stable");
    expect(changeFor(50, 46).label).toBe("stable");
    expect(changeFor(50, 45).label).toBe("decline");
  });
});
