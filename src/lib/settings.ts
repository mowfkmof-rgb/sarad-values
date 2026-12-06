import "server-only";
import { cache } from "react";
import { diagnosticItems, valueScaleItems, type Item } from "@/content/assessments";
import { pricing as defaultPricing, type ProgramSlug } from "@/content/programs";
import { siteSettings } from "@/content/settings";
import { db } from "@/lib/db";
import { thresholds as defaultThresholds } from "@/lib/scoring";

export type Pricing = typeof defaultPricing;
export type Thresholds = typeof defaultThresholds;
export type Contact = typeof siteSettings;
export type ProgramRun = { seats: number; startDate: string; schedule: string; location: string };
export type DiagnosticItems = Record<ProgramSlug, Item[]>;
export type ValueScale = Record<ProgramSlug, { value: string; items: Item[] }[]>;

export const defaults = {
  pricing: defaultPricing,
  thresholds: defaultThresholds,
  contact: siteSettings,
  programRuns: {
    waei: { seats: 0, startDate: "", schedule: "", location: "جدة" },
    tamkeen: { seats: 0, startDate: "", schedule: "", location: "جدة" },
    ittizan: { seats: 0, startDate: "", schedule: "", location: "جدة" },
  } as Record<ProgramSlug, ProgramRun>,
  diagnosticItems: diagnosticItems as DiagnosticItems,
  valueScale: valueScaleItems as ValueScale,
};
export type SettingKey = keyof typeof defaults;
export type Settings = typeof defaults;

/** Item text/reverse edits only; ids and item count always come from the defaults. */
function mergeItems(base: Item[], saved: unknown): Item[] {
  const byId = new Map<string, Partial<Item>>();
  if (Array.isArray(saved)) for (const s of saved) if (s && typeof s.id === "string") byId.set(s.id, s);
  return base.map((it) => {
    const s = byId.get(it.id);
    return s
      ? { id: it.id, parent: String(s.parent ?? it.parent), self: String(s.self ?? it.self), reverse: Boolean(s.reverse) }
      : it;
  });
}

/** All settings, database values over defaults. Cached per request. */
export const getSettings = cache(async (): Promise<Settings> => {
  const rows = await db.setting.findMany();
  const get = (k: SettingKey) => rows.find((r) => r.key === k)?.value as unknown;
  const obj = <T extends object>(k: SettingKey, d: T): T => ({ ...d, ...((get(k) as object) ?? {}) });
  const runs = (get("programRuns") ?? {}) as Partial<Record<ProgramSlug, Partial<ProgramRun>>>;
  const diag = (get("diagnosticItems") ?? {}) as Partial<Record<ProgramSlug, unknown>>;
  const scale = (get("valueScale") ?? {}) as Partial<Record<ProgramSlug, { items?: unknown }[]>>;
  const slugs: ProgramSlug[] = ["waei", "tamkeen", "ittizan"];
  return {
    pricing: obj("pricing", defaults.pricing),
    thresholds: obj("thresholds", defaults.thresholds),
    contact: obj("contact", defaults.contact),
    programRuns: Object.fromEntries(slugs.map((s) => [s, { ...defaults.programRuns[s], ...(runs[s] ?? {}) }])) as Record<ProgramSlug, ProgramRun>,
    diagnosticItems: Object.fromEntries(slugs.map((s) => [s, mergeItems(defaults.diagnosticItems[s], diag[s])])) as DiagnosticItems,
    valueScale: Object.fromEntries(
      slugs.map((s) => [s, defaults.valueScale[s].map((g, i) => ({ value: g.value, items: mergeItems(g.items, scale[s]?.[i]?.items) }))]),
    ) as ValueScale,
  };
});

export async function saveSetting(key: SettingKey, value: unknown, by: string) {
  const json = JSON.parse(JSON.stringify(value));
  await db.setting.upsert({ where: { key }, create: { key, value: json, updatedBy: by }, update: { value: json, updatedBy: by } });
}
