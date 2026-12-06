"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { refundPayment } from "@/lib/payments/moyasar";
import { applyRefund, syncFromMoyasar } from "@/lib/payments/service";
import type { FormState } from "@/lib/validation";

/** Admin only: full refund through Moyasar, then mark the application cancelled. */
export async function refundAction(_prev: FormState, form: FormData): Promise<FormState> {
  await requireUser(["ADMIN"]);
  const id = String(form.get("paymentId") ?? "");
  if (form.get("confirm") !== "on") return { error: "أكّد الاسترداد أولًا." };
  const p = await db.payment.findUnique({ where: { id } });
  if (!p || p.status !== "PAID" || !p.providerPaymentId) return { error: "لا يمكن استرداد هذه العملية." };
  try {
    const remote = await refundPayment(p.providerPaymentId);
    if (remote.status !== "refunded" && remote.status !== "voided") return { error: "لم تؤكد بوابة الدفع الاسترداد بعد." };
    await applyRefund(p.id, remote);
  } catch {
    return { error: "تعذّر الاسترداد من بوابة الدفع. حاول لاحقًا أو من لوحة ميسّر." };
  }
  revalidatePath("/admin/payments");
  return { ok: true };
}

/** Staff: re-check an open payment with Moyasar (for when the parent closed the tab). */
export async function recheckAction(form: FormData) {
  await requireUser(["ADMIN", "STAFF"]);
  const id = String(form.get("paymentId") ?? "");
  const p = await db.payment.findUnique({ where: { id } });
  if (p?.providerPaymentId) await syncFromMoyasar(p.providerPaymentId, p.id);
  revalidatePath("/admin/payments");
}
