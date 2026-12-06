"use client";

import { useActionState } from "react";
import { FormError, SubmitButton } from "@/components/form";
import type { FormState } from "@/lib/validation";

/** Wraps server-rendered fields with a save button and success/error messages. */
export function SettingsForm({
  action,
  children,
  label = "حفظ",
}: {
  action: (p: FormState, f: FormData) => Promise<FormState>;
  children: React.ReactNode;
  label?: string;
}) {
  const [state, formAction] = useActionState(action, undefined);
  return (
    <form action={formAction} className="space-y-4">
      {children}
      {state?.fieldErrors ? (
        <ul className="rounded-xl bg-red-50 p-3 text-sm text-red-800">
          {Object.entries(state.fieldErrors).map(([k, v]) => (
            <li key={k}>
              {k}: {v}
            </li>
          ))}
        </ul>
      ) : null}
      <FormError error={state?.error} />
      {state?.ok ? <p className="rounded-xl bg-green-50 p-3 text-green-900">تم الحفظ ✓ وظهر التعديل في الموقع.</p> : null}
      <SubmitButton className="btn-navy px-6 py-2">{label}</SubmitButton>
    </form>
  );
}
