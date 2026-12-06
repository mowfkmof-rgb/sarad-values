"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ProgramSlug } from "@/content/programs";
import { requireUser } from "@/lib/auth";
import { getSettings, saveSetting, type ProgramRun } from "@/lib/settings";
import type { FormState } from "@/lib/validation";

const num = (min: number, max: number) => z.coerce.number().min(min, `من ${min}`).max(max, `حتى ${max}`);
const SLUGS: ProgramSlug[] = ["waei", "tamkeen", "ittizan"];
const fieldErrors = (e: z.ZodError) => Object.fromEntries(e.issues.map((i) => [String(i.path[0]), i.message]));

function done(): FormState {
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function savePricingAction(_p: FormState, f: FormData): Promise<FormState> {
  const u = await requireUser(["ADMIN"]);
  const r = z
    .object({
      pricePerProgramSar: num(1, 100000),
      threeProgramsBundleSar: num(0, 300000),
      siblingDiscountPercent: num(0, 100),
      twoProgramsDiscountPercent: num(0, 100),
      vatPercent: num(0, 100),
    })
    .safeParse(Object.fromEntries(f));
  if (!r.success) return { error: "راجع الحقول المحددة.", fieldErrors: fieldErrors(r.error) };
  await saveSetting("pricing", { ...r.data, vatEnabled: f.get("vatEnabled") === "on" }, u.email);
  return done();
}

export async function saveThresholdsAction(_p: FormState, f: FormData): Promise<FormState> {
  const u = await requireUser(["ADMIN"]);
  const r = z
    .object({ needsSupportBelow: num(1, 99), goodFrom: num(1, 100), tieMargin: num(0, 50), allLowBelow: num(0, 100) })
    .refine((d) => d.needsSupportBelow < d.goodFrom, { message: "يجب أن يكون أكبر من حد \"يحتاج دعمًا\"", path: ["goodFrom"] })
    .safeParse(Object.fromEntries(f));
  if (!r.success) return { error: "راجع الحقول المحددة.", fieldErrors: fieldErrors(r.error) };
  const current = (await getSettings()).thresholds;
  await saveSetting("thresholds", { ...current, ...r.data }, u.email);
  return done();
}

export async function saveContactAction(_p: FormState, f: FormData): Promise<FormState> {
  const u = await requireUser(["ADMIN"]);
  const r = z
    .object({
      city: z.string().trim().min(2).max(80),
      whatsapp: z.string().trim().regex(/^(9665\d{8})?$/, "بالصيغة 9665XXXXXXXX"),
      phone: z.string().trim().max(20),
      email: z.union([z.literal(""), z.string().trim().email("بريد غير صحيح")]),
      instagram: z.string().trim().max(40).transform((v) => v.replace(/^@/, "")),
    })
    .safeParse(Object.fromEntries(f));
  if (!r.success) return { error: "راجع الحقول المحددة.", fieldErrors: fieldErrors(r.error) };
  await saveSetting("contact", r.data, u.email);
  return done();
}

export async function saveProgramRunsAction(_p: FormState, f: FormData): Promise<FormState> {
  const u = await requireUser(["ADMIN", "STAFF"]);
  const out = {} as Record<ProgramSlug, ProgramRun>;
  for (const s of SLUGS) {
    const seats = Number(f.get(`${s}.seats`) ?? 0);
    if (!Number.isInteger(seats) || seats < 0 || seats > 1000) return { error: "عدد المقاعد رقم صحيح من 0 إلى 1000.", fieldErrors: { [`${s}.seats`]: "رقم غير صحيح" } };
    out[s] = {
      seats,
      startDate: String(f.get(`${s}.startDate`) ?? "").trim().slice(0, 60),
      schedule: String(f.get(`${s}.schedule`) ?? "").trim().slice(0, 120),
      location: String(f.get(`${s}.location`) ?? "").trim().slice(0, 120),
    };
  }
  await saveSetting("programRuns", out, u.email);
  return done();
}

/** Saves item wording and reverse flags. Item ids and count never change, so old results stay comparable. */
export async function saveItemsAction(_p: FormState, f: FormData): Promise<FormState> {
  const u = await requireUser(["ADMIN"]);
  const s = await getSettings();
  const read = (id: string) => {
    const parent = String(f.get(`${id}.parent`) ?? "").trim();
    const self = String(f.get(`${id}.self`) ?? "").trim();
    if (parent.length < 5 || self.length < 5 || parent.length > 300 || self.length > 300) throw new Error(id);
    return { id, parent, self, reverse: f.get(`${id}.reverse`) === "on" };
  };
  try {
    if (f.get("set") === "diagnostic") {
      await saveSetting("diagnosticItems", Object.fromEntries(SLUGS.map((p) => [p, s.diagnosticItems[p].map((it) => read(it.id))])), u.email);
    } else {
      await saveSetting(
        "valueScale",
        Object.fromEntries(SLUGS.map((p) => [p, s.valueScale[p].map((g) => ({ value: g.value, items: g.items.map((it) => read(it.id)) }))])),
        u.email,
      );
    }
  } catch (e) {
    return { error: `كل عبارة بين 5 و300 حرف (راجع ${e instanceof Error ? e.message : ""}).` };
  }
  return done();
}
