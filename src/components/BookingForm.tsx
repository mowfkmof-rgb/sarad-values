"use client";

import { useActionState } from "react";
import { bookInterviewAction } from "@/app/actions/interview";
import { FormError, SubmitButton } from "./form";

type Day = { label: string; slots: { id: string; time: string; location: string }[] };

export function BookingForm({
  applicationId,
  days,
  currentSlotId,
}: {
  applicationId: string;
  days: Day[];
  currentSlotId?: string;
}) {
  const [state, action] = useActionState(bookInterviewAction, undefined);
  return (
    <form action={action} className="mt-6 space-y-6">
      <input type="hidden" name="applicationId" value={applicationId} />
      {days.map((d) => (
        <fieldset key={d.label} className="card">
          <legend className="px-2 font-bold text-navy-900">{d.label}</legend>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {d.slots.map((s) => (
              <label
                key={s.id}
                className="flex cursor-pointer items-center justify-center rounded-xl border border-ivory-200 bg-ivory px-3 py-3 font-bold tabular-nums has-[:checked]:border-gold-500 has-[:checked]:bg-gold-500"
              >
                <input type="radio" name="slotId" value={s.id} defaultChecked={s.id === currentSlotId} className="sr-only" required />
                {s.time}
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink/55">{d.slots[0]?.location}</p>
        </fieldset>
      ))}
      <FormError error={state?.error} />
      <SubmitButton>{currentSlotId ? "تأكيد الموعد الجديد" : "احجز الموعد"}</SubmitButton>
    </form>
  );
}
