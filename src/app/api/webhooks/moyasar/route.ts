import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { syncFromMoyasar } from "@/lib/payments/service";

const same = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

/**
 * Moyasar webhook (backup for when the parent closes the tab before returning).
 * The body is only a hint: we check the shared secret, then re-fetch the payment from the API.
 */
export async function POST(req: Request) {
  const secret = process.env.MOYASAR_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ ok: false }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { type?: string; secret_token?: string; data?: { id?: string } } | null;
  if (!body || typeof body.secret_token !== "string" || !same(body.secret_token, secret)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  if (body.type?.startsWith("payment_") && typeof body.data?.id === "string") {
    const r = await syncFromMoyasar(body.data.id);
    return NextResponse.json({ ok: r.ok });
  }
  return NextResponse.json({ ok: true });
}
