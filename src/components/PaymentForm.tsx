"use client";

import "moyasar-payment-form/dist/moyasar.css";
import { useEffect, useRef, useState } from "react";

type Props = {
  paymentRef: string;
  applicationId: string;
  amountHalalas: number;
  description: string;
  publishableKey: string;
  callbackUrl: string;
};

/** Mounts Moyasar's official payment form. Card data goes straight to Moyasar, never to our server. */
export function PaymentForm({ paymentRef, applicationId, amountHalalas, description, publishableKey, callbackUrl }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    import("moyasar-payment-form")
      .then((mod) => {
        if (cancelled || !el.current) return;
        const Moyasar = (mod.default ?? mod) as unknown as { init: (cfg: Record<string, unknown>) => void };
        el.current.innerHTML = "";
        Moyasar.init({
          element: el.current,
          amount: amountHalalas,
          currency: "SAR",
          description,
          publishable_api_key: publishableKey,
          callback_url: callbackUrl,
          language: "ar",
          methods: ["creditcard"],
          supported_networks: ["mada", "visa", "mastercard"],
          metadata: { payment_ref: paymentRef, application_id: applicationId },
          // Save Moyasar's payment id before the 3-D Secure redirect, so we can still verify it if the parent closes the tab.
          on_completed: async (payment: { id: string }) => {
            await fetch("/api/payments/attach", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ref: paymentRef, id: payment.id }),
            });
          },
        });
      })
      .catch(() => setError("تعذّر تحميل نموذج الدفع. حدّث الصفحة وحاول مرة أخرى."));
    return () => {
      cancelled = true;
    };
  }, [paymentRef, applicationId, amountHalalas, description, publishableKey, callbackUrl]);

  return (
    <div dir="ltr">
      <div ref={el} className="mysr-form" />
      {error ? <p dir="rtl" className="mt-3 text-red-700">{error}</p> : null}
    </div>
  );
}
