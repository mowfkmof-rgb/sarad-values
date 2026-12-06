"use client";

import { useActionState } from "react";
import { updateQuoteAction } from "@/app/actions/quotes";
import { quoteStatuses } from "@/content/sarad";
import { FormError, SubmitButton } from "../form";

export function QuoteStatusForm({ id, status, adminNote }: { id: string; status: string; adminNote: string }) {
  const [state, action] = useActionState(updateQuoteAction, undefined);
  return (
    <form action={action} className="card space-y-4">
      <input type="hidden" name="id" value={id} />
      <FormError error={state?.error} />
      <label className="block">
        <span className="font-bold text-navy-900">حالة الطلب</span>
        <select name="status" defaultValue={status} className="mt-2 block w-full rounded-xl border border-ivory-200 bg-ivory px-4 py-3">
          {quoteStatuses.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="font-bold text-navy-900">ملاحظة داخلية</span>
        <textarea name="adminNote" defaultValue={adminNote} rows={4} maxLength={2000} className="mt-2 block w-full rounded-xl border border-ivory-200 bg-ivory px-4 py-3" placeholder="مثال: تواصلنا معه، يريد العرض قبل الخميس" />
      </label>
      <SubmitButton className="btn-navy w-full">حفظ</SubmitButton>
      {state?.ok ? <p role="status" className="text-center text-sm font-bold text-green-800">تم الحفظ ✓</p> : null}
    </form>
  );
}
