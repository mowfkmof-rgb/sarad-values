"use client";

import { useActionState } from "react";
import { createSlotsAction } from "@/app/actions/interview";
import { Field, FormError, SubmitButton } from "../form";

export function CreateSlotsForm() {
  const [state, action] = useActionState(createSlotsAction, undefined);
  return (
    <form action={action} className="card mt-3 grid gap-4 md:grid-cols-5 md:items-end">
      <Field label="التاريخ" name="date" type="date" required />
      <Field label="وقت أول موعد" name="time" type="time" required />
      <Field label="عدد المواعيد" name="count" type="number" min={1} max={20} defaultValue={6} required />
      <Field label="مدة كل موعد (دقيقة)" name="durationMin" type="number" min={10} max={120} defaultValue={20} required />
      <Field label="المكان" name="location" defaultValue="مقر سُراد، جدة" required />
      <div className="md:col-span-5">
        <FormError error={state?.error} />
        <SubmitButton className="btn-navy">أضف المواعيد</SubmitButton>
        <p className="mt-2 text-xs text-ink/55">الأوقات بتوقيت الرياض.</p>
      </div>
    </form>
  );
}
