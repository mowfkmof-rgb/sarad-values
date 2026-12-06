// Scoring rules from the approved approval document. All thresholds are
// defaults; later they are read from the database and edited in the dashboard.
import type { Item } from "@/content/assessments";
import type { ProgramSlug } from "@/content/programs";

export const PROGRAM_ORDER: ProgramSlug[] = ["waei", "tamkeen", "ittizan"];

export type Answers = Record<string, number>; // item id -> 1..5
export type Version = "parent" | "self";

export const thresholds = {
  needsSupportBelow: 50,
  goodFrom: 75,
  tieMargin: 5,
  allLowBelow: 40,
  minAge: 8,
  maxAge: 16,
  selfFromAge: 12,
};

export function itemScore(item: Item, answer: number): number {
  if (!Number.isInteger(answer) || answer < 1 || answer > 5) {
    throw new Error(`Invalid answer for ${item.id}: ${answer}`);
  }
  return item.reverse ? 6 - answer : answer;
}

/** Mean of 1..5 item scores, converted to 0..100. Every item must be answered. */
export function scaleScore(items: Item[], answers: Answers): number {
  const scores = items.map((it) => {
    const a = answers[it.id];
    if (a === undefined) throw new Error(`Missing answer for ${it.id}`);
    return itemScore(it, a);
  });
  const mean = scores.reduce((s, x) => s + x, 0) / scores.length;
  return Math.round(((mean - 1) / 4) * 100 * 10) / 10;
}

export type Level = "needs_support" | "average" | "good";
export const levelLabel: Record<Level, string> = {
  needs_support: "يحتاج دعمًا",
  average: "متوسط",
  good: "جيد",
};

export function levelFor(score: number, t: Pick<typeof thresholds, "needsSupportBelow" | "goodFrom"> = thresholds): Level {
  if (score < t.needsSupportBelow) return "needs_support";
  if (score < t.goodFrom) return "average";
  return "good";
}

/** Age in whole years on a given date. */
export function ageOn(birthDate: Date, on: Date): number {
  let age = on.getFullYear() - birthDate.getFullYear();
  const m = on.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && on.getDate() < birthDate.getDate())) age--;
  return age;
}

/** Which version to use: parent answers for 8–11, child answers for 12–16. */
export function versionForAge(age: number, t = thresholds): Version | null {
  if (age < t.minAge || age > t.maxAge) return null;
  return age >= t.selfFromAge ? "self" : "parent";
}

export type DiagnosticResult = {
  needScores: Record<ProgramSlug, number>;
  recommended: ProgramSlug[]; // one program, or two when still tied
  allLow: boolean;
};

/**
 * Recommendation rule:
 * 1. Highest need score wins.
 * 2. If the top two are within `tieMargin` points, compare how many items were
 *    scored 4 or 5 (after reversal) in each. More strong items wins.
 * 3. If still tied, recommend both and let the parent choose (the interview confirms).
 */
export function diagnose(
  itemsByProgram: Record<ProgramSlug, Item[]>,
  answers: Answers,
  t = thresholds,
): DiagnosticResult {
  const needScores = {} as Record<ProgramSlug, number>;
  const strongCount = {} as Record<ProgramSlug, number>;
  for (const p of PROGRAM_ORDER) {
    needScores[p] = scaleScore(itemsByProgram[p], answers);
    strongCount[p] = itemsByProgram[p].filter((it) => itemScore(it, answers[it.id]) >= 4).length;
  }
  const ranked = [...PROGRAM_ORDER].sort((a, b) => needScores[b] - needScores[a]);
  const [first, second] = ranked;
  let recommended: ProgramSlug[] = [first];
  if (needScores[first] - needScores[second] < t.tieMargin) {
    if (strongCount[first] > strongCount[second]) recommended = [first];
    else if (strongCount[second] > strongCount[first]) recommended = [second];
    else recommended = [first, second];
  }
  const allLow = PROGRAM_ORDER.every((p) => needScores[p] < t.allLowBelow);
  return { needScores, recommended, allLow };
}

export type ChangeLabel = "clear_improvement" | "slight_improvement" | "stable" | "decline";
export const changeLabelText: Record<ChangeLabel, string> = {
  clear_improvement: "تحسّن واضح",
  slight_improvement: "تحسّن بسيط",
  stable: "ثابت تقريبًا",
  decline: "انخفاض، يناقشه المدرب مع الأسرة",
};

export function changeFor(pre: number, post: number): { delta: number; label: ChangeLabel } {
  const delta = Math.round((post - pre) * 10) / 10;
  let label: ChangeLabel;
  if (delta >= 10) label = "clear_improvement";
  else if (delta >= 5) label = "slight_improvement";
  else if (delta > -5) label = "stable";
  else label = "decline";
  return { delta, label };
}
