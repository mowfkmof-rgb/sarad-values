"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { registerAction } from "@/app/actions/auth";
import { programs } from "@/content/programs";
import { Field, FormError, SubmitButton } from "./form";

export function RegisterForm({ loggedIn, initialProgram }: { loggedIn: boolean; initialProgram?: string }) {
  const [state, action] = useActionState(registerAction, undefined);
  const [diagnostic, setDiagnostic] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const fe = state?.fieldErrors ?? {};
  const v = state?.values ?? {};

  // Carry over the diagnostic result (and birth date) from the quiz, if taken in this browser tab.
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("sarad.diagnostic");
      if (raw) {
        setDiagnostic(raw);
        const v = JSON.parse(raw);
        if (typeof v.birthDate === "string") setBirthDate(v.birthDate);
      }
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <form key={JSON.stringify(v)} action={action} className="card mx-auto max-w-xl space-y-6">
      <input type="hidden" name="diagnostic" value={diagnostic} />

      {!loggedIn ? (
        <fieldset className="space-y-4">
          <legend className="mb-2 text-xl font-bold text-navy-900">بيانات ولي الأمر</legend>
          <Field label="الاسم" name="parentName" defaultValue={v.parentName} autoComplete="name" required error={fe.parentName} />
          <Field label="رقم الجوال" name="phone" defaultValue={v.phone} type="tel" inputMode="tel" dir="ltr" placeholder="05XXXXXXXX" autoComplete="tel" required error={fe.phone} />
          <Field label="البريد الإلكتروني" name="email" defaultValue={v.email} type="email" dir="ltr" autoComplete="email" required error={fe.email} />
          <Field label="كلمة المرور" name="password" type="password" autoComplete="new-password" required minLength={8} hint="8 أحرف على الأقل" error={fe.password} />
          <p className="text-sm text-ink/60">
            لديك حساب؟{" "}
            <Link href="/login?next=/register" className="font-bold text-gold-700 underline">
              سجّل الدخول
            </Link>
          </p>
        </fieldset>
      ) : null}

      <fieldset className="space-y-4">
        <legend className="mb-2 text-xl font-bold text-navy-900">بيانات الطفل</legend>
        <Field label="الاسم الأول" name="childFirstName" defaultValue={v.childFirstName} required error={fe.childFirstName} hint="الاسم الأول فقط يكفي" />
        <Field label="تاريخ الميلاد" name="birthDate" type="date" required value={birthDate} onChange={(e) => setBirthDate(e.target.value)} error={fe.birthDate} />
        <div>
          <span className="font-bold text-navy-900">الجنس</span>
          <div className="mt-2 flex gap-3">
            {[
              { v: "MALE", l: "ذكر" },
              { v: "FEMALE", l: "أنثى" },
            ].map((g) => (
              <label key={g.v} className="flex flex-1 cursor-pointer items-center gap-2 rounded-xl border border-ivory-200 bg-ivory px-4 py-3 has-[:checked]:border-gold-500 has-[:checked]:bg-gold-300/30">
                <input type="radio" name="gender" value={g.v} defaultChecked={v.gender === g.v} required className="accent-[#b8862f]" />
                {g.l}
              </label>
            ))}
          </div>
          {fe.gender ? <span className="mt-1 block text-sm text-red-700">{fe.gender}</span> : null}
        </div>
        <div>
          <span className="font-bold text-navy-900">البرنامج</span>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {programs.map((p) => (
              <label key={p.slug} className="flex cursor-pointer flex-col rounded-xl border border-ivory-200 bg-ivory px-4 py-3 has-[:checked]:border-gold-500 has-[:checked]:bg-gold-300/30">
                <span className="flex items-center gap-2 font-bold">
                  <input type="radio" name="programSlug" value={p.slug} defaultChecked={(v.programSlug ?? initialProgram) === p.slug} required className="accent-[#b8862f]" />
                  {p.name}
                </span>
                <span className="text-xs text-ink/60">«{p.motto}»</span>
              </label>
            ))}
          </div>
          {fe.programSlug ? <span className="mt-1 block text-sm text-red-700">{fe.programSlug}</span> : null}
          {diagnostic ? <p className="mt-2 text-xs text-ink/55">سنحفظ نتيجة الاختبار التشخيصي مع الطلب.</p> : null}
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="mb-2 text-xl font-bold text-navy-900">الموافقات</legend>
        <label className="flex items-start gap-3 rounded-xl bg-ivory-200/50 p-4">
          <input type="checkbox" name="consentAssessments" defaultChecked={v.consentAssessments === "on"} required className="mt-1 h-5 w-5 accent-[#b8862f]" />
          <span className="leading-7">
            أوافق بصفتي ولي الأمر على مشاركة طفلي في مقاييس القيم التربوية (القبلي والبعدي)، وعلى أن أجيب عنه إذا كان
            عمره من 8 إلى 11 سنة.
          </span>
        </label>
        {fe.consentAssessments ? <span className="block text-sm text-red-700">{fe.consentAssessments}</span> : null}
        <label className="flex items-start gap-3 rounded-xl bg-ivory-200/50 p-4">
          <input type="checkbox" name="consentData" defaultChecked={v.consentData === "on"} required className="mt-1 h-5 w-5 accent-[#b8862f]" />
          <span className="leading-7">
            قرأت{" "}
            <Link href="/privacy" target="_blank" className="font-bold text-gold-700 underline">
              سياسة الخصوصية
            </Link>{" "}
            وأوافق على معالجة بيانات طفلي لأغراض البرنامج فقط. ويمكنني سحب الموافقة في أي وقت.
          </span>
        </label>
        {fe.consentData ? <span className="block text-sm text-red-700">{fe.consentData}</span> : null}
      </fieldset>

      <FormError error={state?.error} />
      <SubmitButton>أكمل التسجيل</SubmitButton>
      <p className="text-center text-sm text-ink/60">الخطوة التالية: حجز موعد المقابلة. لا دفع الآن.</p>
    </form>
  );
}
