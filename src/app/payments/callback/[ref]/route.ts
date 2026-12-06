import { NextResponse } from "next/server";
import { syncFromMoyasar } from "@/lib/payments/service";

/**
 * Moyasar redirects the parent here and appends ?id=<moyasar payment id> (plus status/message, which we ignore).
 * Our own reference is in the path. We verify everything with the Moyasar API, never trusting the URL.
 */
export async function GET(req: Request, { params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  const url = new URL(req.url);
  const id = url.searchParams.get("id") ?? "";
  const back = (path: string) => NextResponse.redirect(new URL(path, url.origin), 303);
  if (!id) return back(`/account/payments/${encodeURIComponent(ref)}?error=missing_id`);
  const result = await syncFromMoyasar(id, ref);
  return back(`/account/payments/${encodeURIComponent(ref)}${result.ok ? "" : "?error=" + result.reason}`);
}
