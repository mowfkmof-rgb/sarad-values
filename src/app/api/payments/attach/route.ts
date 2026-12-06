import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";

/** Stores Moyasar's payment id on our open checkout (called by the form before 3-D Secure). */
export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ ok: false }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { ref?: unknown; id?: unknown } | null;
  const ref = typeof body?.ref === "string" ? body.ref : "";
  const id = typeof body?.id === "string" ? body.id : "";
  if (!ref || !id || id.length > 64) return NextResponse.json({ ok: false }, { status: 400 });
  const res = await db.payment.updateMany({
    where: { id: ref, status: "INITIATED", providerPaymentId: null, application: { child: { parentId: user.id } } },
    data: { providerPaymentId: id },
  });
  return NextResponse.json({ ok: res.count === 1 });
}
