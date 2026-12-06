import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDay, programName } from "@/lib/format";
import { invoiceNumber } from "@/lib/payments/service";
import { PriceBreakdown } from "@/components/PriceBreakdown";
import { PrintButton } from "@/components/PrintButton";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "الفاتورة", robots: { index: false } };
export const dynamic = "force-dynamic";

// NOTE: when SARAD registers for VAT, invoices must follow ZATCA e-invoicing (FATOORA) rules
// (e.g. QR code, integration phase). That is NOT implemented here and needs review before turning VAT on.
export default async function InvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const inv = await db.invoice.findUnique({
    where: { id },
    include: { payment: { include: { application: { include: { child: true } } } } },
  });
  if (!inv) notFound();
  const isStaff = user.role === "ADMIN" || user.role === "STAFF";
  if (!isStaff && inv.payment.application.child.parentId !== user.id) notFound();

  const p = inv.payment;
  const taxInvoice = p.vatPercent > 0 && Boolean(inv.sellerVatNumber);
  const sellerName = process.env.SELLER_NAME || "سُراد";
  const siteSettings = (await getSettings()).contact;

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 print:py-0">
      <div className="mb-4 flex justify-end print:hidden">
        <PrintButton />
      </div>
      <article className="overflow-hidden rounded-3xl bg-white shadow-sm print:shadow-none">
        <header className="flex items-center justify-between gap-4 bg-navy-900 p-6 text-ivory print:[print-color-adjust:exact]">
          <div>
            <h1 className="text-2xl font-bold">{taxInvoice ? "فاتورة ضريبية مبسطة" : "فاتورة"}</h1>
            <p className="mt-1 text-sm text-ivory/80" dir="ltr">
              {invoiceNumber(inv.seq, inv.issuedAt)}
            </p>
          </div>
          <Image src="/images/sarad-logo-tent.png" alt="سُراد" width={600} height={559} className="h-20 w-auto" />
        </header>
        <div className="grid gap-6 p-6 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-bold text-gold-700">من</h2>
            <p className="font-bold">{sellerName}</p>
            <p className="text-sm text-ink/70">{siteSettings.city}</p>
            {inv.sellerVatNumber ? <p className="text-sm">الرقم الضريبي: {inv.sellerVatNumber}</p> : null}
          </div>
          <div>
            <h2 className="text-sm font-bold text-gold-700">إلى</h2>
            <p className="font-bold">{inv.buyerName}</p>
            <p className="text-sm text-ink/70" dir="ltr">{inv.buyerPhone}</p>
          </div>
          <div>
            <h2 className="text-sm font-bold text-gold-700">تاريخ الإصدار</h2>
            <p>{fmtDay(inv.issuedAt)}</p>
          </div>
          <div>
            <h2 className="text-sm font-bold text-gold-700">البيان</h2>
            <p>
              برنامج {programName(p.application.programSlug)} للقيم: {p.application.child.firstName}
            </p>
          </div>
        </div>
        <div className="border-t border-ivory-200 p-6">
          <PriceBreakdown p={p} />
          <p className="mt-4 text-sm text-ink/60">
            العملة: ريال سعودي (SAR). طريقة الدفع: بطاقة {p.sourceCompany ? `(${p.sourceCompany})` : ""} عبر ميسّر.
            {p.vatPercent === 0 ? " المنشأة غير مسجلة في ضريبة القيمة المضافة حاليًا." : ""}
          </p>
          {p.status === "REFUNDED" || p.status === "VOIDED" ? (
            <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800">تم استرداد هذا المبلغ{p.refundedAt ? ` بتاريخ ${fmtDay(p.refundedAt)}` : ""}.</p>
          ) : null}
        </div>
      </article>
    </section>
  );
}
