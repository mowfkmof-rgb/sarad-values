import "server-only";
import type { Prisma } from "@prisma/client";
import { db } from "@/lib/db";
import { quote, type OtherPaid } from "@/lib/pricing";
import { getSettings } from "@/lib/settings";
import { fetchPayment, type MoyasarPayment } from "./moyasar";

/** Other paid applications of the same parent, used for discounts. */
async function otherPaidFor(parentId: string, excludeApplicationId: string): Promise<OtherPaid[]> {
  return db.application.findMany({
    where: { id: { not: excludeApplicationId }, status: "PAID", child: { parentId } },
    select: { childId: true, programSlug: true },
  });
}

/**
 * Returns the open checkout for an accepted application, creating it (or re-pricing it) if needed.
 * The amount is always computed on the server.
 */
export async function openCheckout(applicationId: string, parentId: string) {
  const app = await db.application.findFirst({ where: { id: applicationId, child: { parentId } } });
  if (!app || app.status !== "ACCEPTED") return null;
  const s = await getSettings();
  const seats = s.programRuns[app.programSlug as keyof typeof s.programRuns]?.seats ?? 0;
  if (seats > 0) {
    const taken = await db.application.count({ where: { programSlug: app.programSlug, status: "PAID" } });
    if (taken >= seats) return { full: true as const };
  }
  const q = quote(app, await otherPaidFor(parentId, app.id), s.pricing);
  const data = {
    subtotalHalalas: q.subtotalHalalas,
    discountHalalas: q.discountHalalas,
    discountReason: q.discountReason,
    vatPercent: q.vatPercent,
    vatHalalas: q.vatHalalas,
    amountHalalas: q.amountHalalas,
  };
  const open = await db.payment.findFirst({
    where: { applicationId: app.id, status: "INITIATED", providerPaymentId: null },
    orderBy: { createdAt: "desc" },
  });
  const payment = open
    ? await db.payment.update({ where: { id: open.id }, data })
    : await db.payment.create({ data: { applicationId: app.id, ...data } });
  return { app, payment, quote: q };
}

type SyncResult = { ok: true; paymentId: string; status: string } | { ok: false; reason: string; paymentId?: string };

/**
 * Fetches the payment from Moyasar and applies it to our records.
 * Never trusts the browser: amount, currency and our reference must match.
 */
export async function syncFromMoyasar(providerId: string, expectedRef?: string): Promise<SyncResult> {
  let remote: MoyasarPayment;
  try {
    remote = await fetchPayment(providerId);
  } catch {
    return { ok: false, reason: "fetch_failed" };
  }
  const ref = remote.metadata?.payment_ref;
  if (!ref || (expectedRef && ref !== expectedRef)) return { ok: false, reason: "ref_mismatch" };

  const local = await db.payment.findUnique({ where: { id: ref }, include: { application: { include: { child: { include: { parent: true } } } } } });
  if (!local) return { ok: false, reason: "unknown_ref" };
  if (local.providerPaymentId && local.providerPaymentId !== remote.id) return { ok: false, reason: "ref_mismatch", paymentId: local.id };
  if (remote.amount !== local.amountHalalas || remote.currency !== local.currency) {
    await db.payment.update({ where: { id: local.id }, data: { status: "FAILED", providerPaymentId: remote.id, providerMessage: "amount_mismatch" } });
    return { ok: false, reason: "amount_mismatch", paymentId: local.id };
  }

  const common: Prisma.PaymentUpdateInput = {
    providerPaymentId: remote.id,
    providerMessage: remote.source?.message ?? null,
    sourceType: remote.source?.type ?? null,
    sourceCompany: remote.source?.company ?? null,
  };

  if (remote.status === "paid" || remote.status === "captured") {
    await db.$transaction(async (tx) => {
      const fresh = await tx.payment.findUniqueOrThrow({ where: { id: local.id } });
      if (fresh.status === "PAID") return; // already applied (callback + webhook both arrive)
      await tx.payment.update({ where: { id: local.id }, data: { ...common, status: "PAID", paidAt: new Date() } });
      await tx.application.update({ where: { id: local.applicationId }, data: { status: "PAID" } });
      const parent = local.application.child.parent;
      await tx.invoice.create({
        data: { paymentId: local.id, buyerName: parent.name, buyerPhone: parent.phone, sellerVatNumber: process.env.SELLER_VAT_NUMBER || null },
      });
    }, { isolationLevel: "Serializable" });
    return { ok: true, paymentId: local.id, status: "PAID" };
  }
  if (remote.status === "refunded" || remote.status === "voided") {
    await applyRefund(local.id, remote);
    return { ok: true, paymentId: local.id, status: remote.status.toUpperCase() };
  }
  if (remote.status === "failed") {
    if (local.status === "INITIATED") await db.payment.update({ where: { id: local.id }, data: { ...common, status: "FAILED" } });
    return { ok: true, paymentId: local.id, status: "FAILED" };
  }
  // initiated / authorized: nothing final yet
  await db.payment.update({ where: { id: local.id }, data: common });
  return { ok: true, paymentId: local.id, status: "INITIATED" };
}

export async function applyRefund(paymentId: string, remote: MoyasarPayment) {
  await db.$transaction(async (tx) => {
    const p = await tx.payment.findUniqueOrThrow({ where: { id: paymentId } });
    if (p.status === "REFUNDED" || p.status === "VOIDED") return;
    await tx.payment.update({
      where: { id: paymentId },
      data: {
        status: remote.status === "voided" ? "VOIDED" : "REFUNDED",
        refundedAt: new Date(),
        refundedHalalas: remote.refunded ?? p.amountHalalas,
      },
    });
    await tx.application.update({ where: { id: p.applicationId }, data: { status: "CANCELLED" } });
  });
}

export const invoiceNumber = (seq: number, issuedAt: Date) =>
  `SRD-${issuedAt.getUTCFullYear()}-${String(seq).padStart(5, "0")}`;
