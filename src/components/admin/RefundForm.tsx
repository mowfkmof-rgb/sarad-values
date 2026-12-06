"use client";

import { useActionState } from "react";
import { refundAction } from "@/app/actions/payments";
import { FormError, SubmitButton } from "@/components/form";

export function RefundForm({ paymentId }: { paymentId: string }) {
  const [state, action] = useActionState(refundAction, undefined);
  if (state?.ok) return <span className="text-sm text-green-800">تم الاسترداد ✓</span>;
  return (
    <form action={action} className="space-y-2">
      <input type="hidden" name="paymentId" value={paymentId} />
      <label className="flex items-center gap-2 text-xs">
        <input type="checkbox" name="confirm" /> أؤكد استرداد كامل المبلغ وإلغاء التسجيل
      </label>
      <SubmitButton className="rounded-full bg-red-700 px-3 py-1 text-xs font-bold text-white">استرداد</SubmitButton>
      <FormError error={state?.error} />
    </form>
  );
}
