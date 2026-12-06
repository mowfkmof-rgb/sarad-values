import Link from "next/link";
import type { PaymentStatus } from "@prisma/client";
import { recheckAction } from "@/app/actions/payments";
import { RefundForm } from "@/components/admin/RefundForm";
import { formatSar } from "@/content/settings";
import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDateTime, programName } from "@/lib/format";
import { moyasarConfigured, moyasarTestMode } from "@/lib/payments/moyasar";
import { invoiceNumber } from "@/lib/payments/service";

export const dynamic = "force-dynamic";

const statusLabel: Record<PaymentStatus, { label: string; tone: string }> = {
  INITIATED: { label: "لم يكتمل", tone: "bg-ivory-200 text-ink/70" },
  PAID: { label: "مدفوع", tone: "bg-green-50 text-green-900" },
  FAILED: { label: "فشل", tone: "bg-red-50 text-red-800" },
  REFUNDED: { label: "مُسترد", tone: "bg-amber-50 text-amber-900" },
  VOIDED: { label: "مُلغى", tone: "bg-amber-50 text-amber-900" },
};

export default async function AdminPayments() {
  const me = await currentUser();
  const payments = await db.payment.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    include: { invoice: true, application: { include: { child: { include: { parent: true } } } } },
  });
  const paid = payments.filter((p) => p.status === "PAID").reduce((s, p) => s + p.amountHalalas, 0);

  return (
    <div>
      <h1 className="section-title">المدفوعات والاسترداد</h1>
      <p className="mt-2 text-ink/70">
        بوابة الدفع:{" "}
        {!moyasarConfigured() ? (
          <b className="text-red-800">غير مربوطة (أضف مفاتيح ميسّر)</b>
        ) : moyasarTestMode() ? (
          <b className="text-amber-800">ميسّر (وضع تجريبي، لا أموال حقيقية)</b>
        ) : (
          <b className="text-green-800">ميسّر (وضع حقيقي)</b>
        )}
        {" · "}إجمالي المدفوع في آخر 200 عملية: <b>{formatSar(paid / 100)}</b>
      </p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse rounded-2xl bg-white text-sm shadow-sm">
          <thead>
            <tr className="bg-navy-900 text-ivory">
              <th className="p-3 text-right">التاريخ</th>
              <th className="p-3 text-right">ولي الأمر / الطفل</th>
              <th className="p-3 text-right">البرنامج</th>
              <th className="p-3 text-right">المبلغ</th>
              <th className="p-3 text-right">الحالة</th>
              <th className="p-3 text-right">الفاتورة</th>
              <th className="p-3 text-right">إجراء</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-ink/60">
                  لا توجد عمليات دفع بعد.
                </td>
              </tr>
            ) : null}
            {payments.map((p) => (
              <tr key={p.id} className="border-t border-ivory-200 align-top">
                <td className="p-3">{fmtDateTime(p.createdAt)}</td>
                <td className="p-3">
                  {p.application.child.parent.name}
                  <br />
                  <span className="text-ink/60">{p.application.child.firstName}</span>
                </td>
                <td className="p-3">{programName(p.application.programSlug)}</td>
                <td className="p-3 tabular-nums">
                  {formatSar(p.amountHalalas / 100)}
                  {p.discountHalalas > 0 ? <span className="block text-xs text-green-800">خصم {formatSar(p.discountHalalas / 100)}</span> : null}
                </td>
                <td className="p-3">
                  <span className={`rounded-full px-3 py-1 font-semibold ${statusLabel[p.status].tone}`}>{statusLabel[p.status].label}</span>
                  {p.sourceCompany ? <span className="mt-1 block text-xs text-ink/60">{p.sourceCompany}</span> : null}
                </td>
                <td className="p-3">
                  {p.invoice ? (
                    <Link className="font-bold text-gold-700 underline" href={`/invoices/${p.invoice.id}`} dir="ltr">
                      {invoiceNumber(p.invoice.seq, p.invoice.issuedAt)}
                    </Link>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="p-3">
                  {p.status === "PAID" && me?.role === "ADMIN" ? <RefundForm paymentId={p.id} /> : null}
                  {p.status === "INITIATED" && p.providerPaymentId ? (
                    <form action={recheckAction}>
                      <input type="hidden" name="paymentId" value={p.id} />
                      <button className="text-xs font-bold text-navy-900 underline">تحقّق من البوابة</button>
                    </form>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
