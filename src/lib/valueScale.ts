// Values scale (pre/post) scoring. Pure functions, unit-tested.
import { valueScaleItems, type Item } from "@/content/assessments";
import type { ProgramSlug } from "@/content/programs";
import { changeFor, levelFor, scaleScore, thresholds, type Answers, type ChangeLabel, type Level } from "@/lib/scoring";

type Scale = Record<ProgramSlug, { value: string; items: Item[] }[]>;

export type ValueScaleScores = { total: number; values: { value: string; score: number }[] };

export const scaleItemsFor = (program: ProgramSlug, scale: Scale = valueScaleItems): Item[] => scale[program].flatMap((v) => v.items);

/** Interleaves the three values so items of one value are not shown together. */
export function orderedItems(program: ProgramSlug, scale: Scale = valueScaleItems): Item[] {
  const groups = scale[program].map((v) => v.items);
  const max = Math.max(...groups.map((g) => g.length));
  const out: Item[] = [];
  for (let i = 0; i < max; i++) for (const g of groups) if (g[i]) out.push(g[i]);
  return out;
}

/** Keeps only answers for this program's items; throws if any item is missing or invalid. */
export function cleanAnswers(program: ProgramSlug, raw: unknown, scale: Scale = valueScaleItems): Answers {
  if (!raw || typeof raw !== "object") throw new Error("answers must be an object");
  const src = raw as Record<string, unknown>;
  const out: Answers = {};
  for (const it of scaleItemsFor(program, scale)) {
    const v = src[it.id];
    if (typeof v !== "number" || !Number.isInteger(v) || v < 1 || v > 5) throw new Error(`bad answer for ${it.id}`);
    out[it.id] = v;
  }
  return out;
}

export function scoreValueScale(program: ProgramSlug, answers: Answers, scale: Scale = valueScaleItems): ValueScaleScores {
  return {
    total: scaleScore(scaleItemsFor(program, scale), answers),
    values: scale[program].map((v) => ({ value: v.value, score: scaleScore(v.items, answers) })),
  };
}

export type ValueRow = {
  value: string;
  pre: number | null;
  post: number | null;
  preLevel: Level | null;
  postLevel: Level | null;
  change: { delta: number; label: ChangeLabel } | null;
};

/** Rows for the results table/chart: one per value, then the total. */
export function compare(
  pre: ValueScaleScores | null,
  post: ValueScaleScores | null,
  t: Pick<typeof thresholds, "needsSupportBelow" | "goodFrom"> = thresholds,
): { rows: ValueRow[]; total: ValueRow } {
  const names = (pre ?? post)?.values.map((v) => v.value) ?? [];
  const row = (value: string, a: number | null, b: number | null): ValueRow => ({
    value,
    pre: a,
    post: b,
    preLevel: a === null ? null : levelFor(a, t),
    postLevel: b === null ? null : levelFor(b, t),
    change: a !== null && b !== null ? changeFor(a, b) : null,
  });
  const find = (s: ValueScaleScores | null, n: string) => s?.values.find((v) => v.value === n)?.score ?? null;
  return {
    rows: names.map((n) => row(n, find(pre, n), find(post, n))),
    total: row("المجموع", pre?.total ?? null, post?.total ?? null),
  };
}
