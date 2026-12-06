import "server-only";

/** Minimal Moyasar REST client (docs.moyasar.com). Basic auth: secret key as username, empty password. */

export type MoyasarPayment = {
  id: string;
  status: "initiated" | "paid" | "failed" | "authorized" | "captured" | "refunded" | "voided" | "verified";
  amount: number; // halalas
  currency: string;
  refunded?: number;
  description?: string | null;
  metadata?: Record<string, string> | null;
  source?: { type?: string; company?: string; message?: string | null } | null;
};

const apiBase = () => (process.env.MOYASAR_API_BASE || "https://api.moyasar.com/v1").replace(/\/$/, "");

export const moyasarConfigured = () =>
  Boolean(process.env.MOYASAR_SECRET_KEY && process.env.NEXT_PUBLIC_MOYASAR_PUBLISHABLE_KEY);

/** True while test keys are used (no real money moves). */
export const moyasarTestMode = () => (process.env.MOYASAR_SECRET_KEY ?? "").startsWith("sk_test_");

async function call(path: string, init?: RequestInit): Promise<MoyasarPayment> {
  const key = process.env.MOYASAR_SECRET_KEY;
  if (!key) throw new Error("MOYASAR_SECRET_KEY is not set");
  const res = await fetch(`${apiBase()}${path}`, {
    ...init,
    headers: {
      Authorization: "Basic " + Buffer.from(`${key}:`).toString("base64"),
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Moyasar ${init?.method ?? "GET"} ${path} → ${res.status}`);
  return (await res.json()) as MoyasarPayment;
}

export const fetchPayment = (id: string) => call(`/payments/${encodeURIComponent(id)}`);

/** Full refund when amount is omitted. */
export const refundPayment = (id: string, amountHalalas?: number) =>
  call(`/payments/${encodeURIComponent(id)}/refund`, {
    method: "POST",
    body: amountHalalas ? JSON.stringify({ amount: amountHalalas }) : undefined,
  });
