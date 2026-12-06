"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { submitQuoteAction } from "@/app/actions/quotes";
import { formatOptions, orgTypes, outsideTheField, quoteServices, venueTypes } from "@/content/sarad";
import { Field, FormError, SubmitButton } from "./form";

function Select({
  label,
  name,
  options,
  error,
  required,
  defaultValue,
  placeholder = "اختر…",
  onChange,
}: {
  label: string;
  name: string;
  options: readonly { value: string; label: string }[];
  error?: string;
  required?: boolean;
  defaultValue?: string;
  placeholder?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="font-bold text-navy-900">
        {label} {required ? null : <span className="text-sm font-normal text-ink/50">(اختياري)</span>}
      </span>
      <select
        name={name}
        required={required}
        defaultValue={defaultValue ?? ""}
        aria-invalid={!!error}
        onChange={(e) => onChange?.(e.target.value)}
        className={`mt-2 block w-full rounded-xl border bg-ivory px-4 py-3 text-base ${error ? "border-red-400" : "border-ivory-200"}`}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error ? <span className="mt-1 block text-sm text-red-700">{error}</span> : null}
    </label>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-4 border-t border-ivory-200 pt-6 first:border-0 first:pt-0">
      <legend className="mb-2 flex items-center gap-3 text-xl font-bold text-navy-900">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-sm text-gold-300">{n}</span>
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

export function QuoteForm({ initialService }: { initialService?: string }) {
  const [state, action] = useActionState(submitQuoteAction, undefined);
  const fe = state?.fieldErrors ?? {};
  const v = state?.values ?? {};
  const [service, setService] = useState(v.service ?? initialService ?? "");

  return (
    <form key={JSON.stringify(v)} action={action} className="card relative space-y-8" noValidate>
      {/* Honeypot for bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          اترك هذا الحقل فارغًا
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <FormError error={state?.error} />

      <Step n={1} title="بيانات الجهة">
        <Field label="اسم الجهة" name="orgName" defaultValue={v.orgName} required error={fe.orgName} placeholder="مثال: أكاديمية النجوم الرياضية" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="نوع الجهة" name="orgType" options={orgTypes} required defaultValue={v.orgType} error={fe.orgType} />
          <Field label="المدينة" name="city" defaultValue={v.city ?? "جدة"} required error={fe.city} />
        </div>
      </Step>

      <Step n={2} title="بيانات المسؤول">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="الاسم" name="contactName" defaultValue={v.contactName} autoComplete="name" required error={fe.contactName} />
          <Field label="المسمى الوظيفي (اختياري)" name="jobTitle" defaultValue={v.jobTitle} error={fe.jobTitle} placeholder="مثال: مدير الأكاديمية" />
          <Field label="رقم الجوال" name="phone" type="tel" inputMode="tel" dir="ltr" placeholder="05XXXXXXXX" autoComplete="tel" defaultValue={v.phone} required error={fe.phone} />
          <Field label="البريد الإلكتروني (اختياري)" name="email" type="email" dir="ltr" autoComplete="email" defaultValue={v.email} error={fe.email} />
        </div>
      </Step>

      <Step n={3} title="ماذا تحتاج؟">
        <Select label="الخدمة المطلوبة" name="service" options={quoteServices} required defaultValue={service} error={fe.service} onChange={setService} />

        {service === "experience" ? (
          <div className="rounded-2xl bg-ivory-200/50 p-4">
            <p className="font-bold text-navy-900">تجارب «خارج الملعب» التي تهمّك <span className="text-sm font-normal text-ink/50">(اختياري)</span></p>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {outsideTheField.experiences.map((e) => (
                <label key={e.key} className="flex cursor-pointer items-center gap-2 rounded-xl border border-ivory-200 bg-white px-3 py-2">
                  <input type="checkbox" name="experiences" value={e.key} className="h-5 w-5 accent-gold-500" />
                  <span>
                    <span className="block font-bold text-navy-900">{e.name}</span>
                    <span className="block text-xs text-ink/55" dir="ltr">{e.nameEn}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="شكل التنفيذ" name="format" options={formatOptions} defaultValue={v.format} error={fe.format} />
          <Select label="مكان التنفيذ" name="venue" options={venueTypes} defaultValue={v.venue} error={fe.venue} />
          <Field label="العدد المتوقع للمشاركين (اختياري)" name="participants" type="number" inputMode="numeric" min={1} defaultValue={v.participants} error={fe.participants} />
          <Field label="التاريخ المفضّل (اختياري)" name="preferredDate" defaultValue={v.preferredDate} error={fe.preferredDate} placeholder="مثال: نهاية يناير، أو يوم خميس" />
          <Field label="الأعمار من (اختياري)" name="ageFrom" type="number" inputMode="numeric" min={3} max={99} defaultValue={v.ageFrom} error={fe.ageFrom} />
          <Field label="الأعمار إلى (اختياري)" name="ageTo" type="number" inputMode="numeric" min={3} max={99} defaultValue={v.ageTo} error={fe.ageTo} />
        </div>
        <Field label="الميزانية التقريبية (اختياري)" name="budget" defaultValue={v.budget} error={fe.budget} hint="تساعدنا على اقتراح النموذج المناسب، ويمكنك تركها فارغة." />
        <label className="block">
          <span className="font-bold text-navy-900">
            تفاصيل إضافية <span className="text-sm font-normal text-ink/50">(اختياري)</span>
          </span>
          <textarea
            name="notes"
            rows={4}
            defaultValue={v.notes}
            maxLength={1500}
            placeholder="حدّثنا عن المناسبة، أو الهدف، أو أي فكرة في بالك…"
            className="mt-2 block w-full rounded-xl border border-ivory-200 bg-ivory px-4 py-3 text-base"
          />
          {fe.notes ? <span className="mt-1 block text-sm text-red-700">{fe.notes}</span> : null}
        </label>
      </Step>

      <div>
        <label className="flex items-start gap-3">
          <input type="checkbox" name="consent" className="mt-1 h-5 w-5 accent-gold-500" defaultChecked={v.consent === "on"} />
          <span className="leading-7 text-ink/80">
            أوافق على أن تتواصل معي سُراد بخصوص هذا الطلب، وعلى حفظ بياناتي لهذا الغرض حسب{" "}
            <Link href="/privacy" className="font-bold text-gold-700 underline" target="_blank">
              سياسة الخصوصية
            </Link>
            .
          </span>
        </label>
        {fe.consent ? <p className="mt-1 text-sm text-red-700">{fe.consent}</p> : null}
      </div>

      <SubmitButton>أرسل طلب العرض</SubmitButton>
      <p className="text-center text-sm text-ink/55">لا يوجد أي التزام أو دفع الآن. سيتواصل معك فريق سُراد لمناقشة التفاصيل وإرسال العرض.</p>
    </form>
  );
}
