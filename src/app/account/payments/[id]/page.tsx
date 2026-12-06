import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { programName } from "@/lib/format";
import { PriceBreakdown } from "@/components/PriceBreakdown";

export const metadata: Metadata = { title: "نتيجة الدفع" };
export const dynamic = "force-dynamic";

export default async function PaymentResultPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser(["PARENT"]);
  const { id } = await params;
  const p = await db.payment.findFirst({
    where: { id, application: { child: { parentId: user.id } } },
    include: { application: { include: { child: true } }, invoice: true },
  });
  if (!p) notFound();
  const app = p.application;
  const female = app.child.gender === "FEMALE";

  return (
    <section className="mx-auto max-w-2xl px-4 py-10 md:py-14">
      {p.status === "PAID" ? (
        <div className="rounded-3xl bg-navy-900 p-8 text-center text-ivory">
          <p className="text-5xl">🎉</p>
          <h1 className="mt-3 text-3xl font-bold">
            مبروك! <span className="gold-text">{app.child.firstName}</span> {female ? "صارت من بطلات" : "صار من أبطال"}{" "}
            {programName(app.programSlug)}
          </h1>
          <p className="mt-3 text-ivory/80">تم الدفع بنجاح، وأُصدرت الفاتورة. نراكم في أول لقاء!</p>
        </div>
      ) : p.status === "FAILED" ? (
        <div className="card text-center">
          <h1 className="text-2xl font-bold text-red-800">لم يكتمل الدفع</h1>
          <p className="mt-2 text-ink/75">لم يُخصم أي مبلغ. يمكنك المحاولة مرة أخرى ببطاقة أخرى.</p>
          {p.providerMessage ? <p className="mt-1 text-sm text-ink/60" dir="ltr">{p.providerMessage}</p> : null}
        </div>
      ) : p.status === "INITIATED" ? (
        <div className="card text-center">
          <h1 className="text-2xl font-bold text-navy-900">نتحقق من عملية الدفع…</h1>
          <p className="mt-2 text-ink/75">إن لم تكمل الدفع بعد، يمكنك العودة إليه الآن.</p>
        </div>
      ) : (
        <div className="card text-center">
          <h1 className="text-2xl font-bold text-navy-900">تم استرداد المبلغ</h1>
          <p className="mt-2 text-ink/75">أُلغي التسجيل في هذا البرنامج وأعيد المبلغ إلى البطاقة.</p>
        </div>
      )}

      <div className="card mt-6">
        <PriceBreakdown p={p} />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {p.invoice ? (
          <Link href={`/invoices/${p.invoice.id}`} className="btn-gold px-5 py-3">
            عرض الفاتورة
          </Link>
        ) : null}
        {app.status === "ACCEPTED" && p.status !== "PAID" ? (
          <Link href={`/account/pay/${app.id}`} className="btn-gold px-5 py-3">
            {p.status === "FAILED" ? "حاول مرة أخرى" : "العودة للدفع"}
          </Link>
        ) : null}
        <Link href="/account" className="btn-navy px-5 py-3">
          حسابي
        </Link>
      </div>
    </section>
  );
}
