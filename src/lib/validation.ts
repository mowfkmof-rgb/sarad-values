import { z } from "zod";
import { ageOn, thresholds } from "./scoring";

export const CONSENT_TEXT_VERSION = "2026-12-06";

export const programSlugSchema = z.enum(["waei", "tamkeen", "ittizan"], {
  error: "اختر البرنامج.",
});

export const parentSchema = z.object({
  parentName: z.string().trim().min(2, "اكتب اسم ولي الأمر.").max(80),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, "").replace(/^\+966/, "0").replace(/^966/, "0"))
    .refine((v) => /^05\d{8}$/.test(v), "اكتب رقم جوال سعودي يبدأ بـ 05 ومكوّن من 10 أرقام."),
  email: z.string().trim().toLowerCase().email("اكتب بريدًا إلكترونيًا صحيحًا."),
  password: z.string().min(8, "كلمة المرور 8 أحرف على الأقل.").max(100),
});

export const childSchema = z.object({
  childFirstName: z.string().trim().min(2, "اكتب الاسم الأول للطفل.").max(40),
  birthDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "اكتب تاريخ ميلاد الطفل.")
    .refine((v) => {
      const [y, m, d] = v.split("-").map(Number);
      const age = ageOn(new Date(y, m - 1, d), new Date());
      return age >= thresholds.minAge && age <= thresholds.maxAge;
    }, `البرنامج للأعمار من ${thresholds.minAge} إلى ${thresholds.maxAge} سنة.`),
  gender: z.enum(["MALE", "FEMALE"], { error: "اختر الجنس." }),
  programSlug: programSlugSchema,
  consentAssessments: z.literal("on", { error: "موافقة ولي الأمر على الاختبارات مطلوبة." }),
  consentData: z.literal("on", { error: "الموافقة على سياسة الخصوصية مطلوبة." }),
  diagnostic: z.string().optional(),
});

export type FormState =
  | { ok?: boolean; error?: string; fieldErrors?: Record<string, string>; values?: Record<string, string> }
  | undefined;

/** Echo back what the user typed (never passwords) so the form keeps it after an error. */
export function keepValues(form: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of form.entries()) if (typeof v === "string" && !/password/i.test(k)) out[k] = v;
  return out;
}

export function firstErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

/** Parses the diagnostic JSON saved by the quiz; ignores anything malformed. */
export function parseDiagnostic(raw: string | undefined) {
  if (!raw) return undefined;
  try {
    const v = JSON.parse(raw);
    if (v && typeof v === "object" && v.result && v.answers) {
      return { answers: v.answers, result: v.result, version: v.version, at: v.at };
    }
  } catch {
    /* ignore */
  }
  return undefined;
}
