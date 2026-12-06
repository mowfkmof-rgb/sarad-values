"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { formatOptions, orgTypes, quoteServices, quoteStatuses, venueTypes } from "@/content/sarad";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { keepValues, type FormState } from "@/lib/validation";

const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((x) => x.value) as [T[number]["value"], ...T[number]["value"][]];

const optText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `${max} حرفًا كحد أقصى.`)
    .optional()
    .transform((v) => (v ? v : undefined));

const optInt = (min: number, max: number, msg: string) =>
  z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? Number(v) : undefined))
    .refine((v) => v === undefined || (Number.isInteger(v) && v >= min && v <= max), msg);

const quoteSchema = z
  .object({
    orgName: z.string().trim().min(2, "اكتب اسم الجهة.").max(120),
    orgType: z.enum(values(orgTypes), { error: "اختر نوع الجهة." }),
    contactName: z.string().trim().min(2, "اكتب اسم المسؤول.").max(80),
    jobTitle: optText(80),
    phone: z
      .string()
      .trim()
      .transform((v) => v.replace(/[\s-]/g, "").replace(/^\+966/, "0").replace(/^00966/, "0").replace(/^966/, "0"))
      .refine((v) => /^05\d{8}$/.test(v), "اكتب رقم جوال سعودي يبدأ بـ 05 ومكوّن من 10 أرقام."),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .optional()
      .transform((v) => (v ? v : undefined))
      .refine((v) => v === undefined || z.string().email().safeParse(v).success, "اكتب بريدًا إلكترونيًا صحيحًا."),
    city: z.string().trim().min(2, "اكتب المدينة.").max(60),
    service: z.enum(values(quoteServices), { error: "اختر الخدمة المطلوبة." }),
    format: z.enum(values(formatOptions)).optional(),
    participants: optInt(1, 100000, "اكتب عددًا صحيحًا."),
    ageFrom: optInt(3, 99, "عمر غير صحيح."),
    ageTo: optInt(3, 99, "عمر غير صحيح."),
    preferredDate: optText(60),
    venue: z.enum(values(venueTypes)).optional(),
    budget: optText(80),
    notes: optText(1500),
    consent: z.literal("on", { error: "الموافقة على التواصل وسياسة الخصوصية مطلوبة." }),
  })
  .refine((d) => d.ageFrom === undefined || d.ageTo === undefined || d.ageFrom <= d.ageTo, {
    message: "العمر «إلى» يجب أن يكون أكبر من «من».",
    path: ["ageTo"],
  });

const EXPERIENCES = ["show", "code", "live"];

export async function submitQuoteAction(_prev: FormState, form: FormData): Promise<FormState> {
  // Honeypot: real people never fill this hidden field.
  if (String(form.get("website") ?? "").trim()) redirect("/quote/thanks");

  const raw = Object.fromEntries(
    [...form.entries()].filter(([k, v]) => typeof v === "string" && k !== "experiences" && v !== ""),
  );
  const r = quoteSchema.safeParse(raw);
  if (!r.success) {
    return {
      error: "راجع الحقول المحددة باللون الأحمر.",
      fieldErrors: Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])),
      values: keepValues(form),
    };
  }
  const d = r.data;
  const experiences =
    d.service === "experience"
      ? form.getAll("experiences").map(String).filter((x) => EXPERIENCES.includes(x))
      : [];

  await db.quoteRequest.create({
    data: {
      orgName: d.orgName,
      orgType: d.orgType,
      contactName: d.contactName,
      jobTitle: d.jobTitle,
      phone: d.phone,
      email: d.email,
      city: d.city,
      service: d.service,
      experiences,
      format: d.format,
      participants: d.participants,
      ageFrom: d.ageFrom,
      ageTo: d.ageTo,
      preferredDate: d.preferredDate,
      venue: d.venue,
      budget: d.budget,
      notes: d.notes,
      consentAt: new Date(),
    },
  });
  revalidatePath("/admin/quotes");
  redirect("/quote/thanks");
}

export async function updateQuoteAction(_prev: FormState, form: FormData): Promise<FormState> {
  await requireUser(["ADMIN", "STAFF"]);
  const r = z
    .object({
      id: z.string().min(1),
      status: z.enum(values(quoteStatuses)),
      adminNote: z.string().trim().max(2000).optional(),
    })
    .safeParse(Object.fromEntries(form));
  if (!r.success) return { error: "تعذّر الحفظ." };
  await db.quoteRequest.update({
    where: { id: r.data.id },
    data: { status: r.data.status, adminNote: r.data.adminNote || null },
  });
  revalidatePath("/admin/quotes");
  revalidatePath(`/admin/quotes/${r.data.id}`);
  return { ok: true };
}
