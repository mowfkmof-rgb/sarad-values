import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { programName } from "@/lib/format";
import { moyasarConfigured, moyasarTestMode } from "@/lib/payments/moyasar";
import { openCheckout } from "@/lib/payments/service";
import { siteOrigin } from "@/lib/site";
import { PaymentForm } from "@/components/PaymentForm";
import { PriceBreakdown } from "@/components/PriceBreakdown";

export const metadata: Metadata = { title: "إتمام الدفع" };
export const dynamic = "force-dynamic";

export default async function PayPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser(["PARENT"]);
  const { id } = await params;
  const app = await db.application.findFirst({ where: { id, child: { parentId: user.id } }, include: { child: true } });
  if (!app) notFound();
  if (app.status === "PAID") redirect("/account");
  if (app.status !== "ACCEPTED") redirect("/account");

  const checkout = await openCheckout(app.id, user.id);
  if (!checkout) redirect("/account");
  if ("full" in checkout) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-14">
        <div className="card text-center">
          <h1 className="text-2xl font-bold text-navy-900">اكتملت مقاعد هذه الدورة</h1>
          <p className="mt-2 text-ink/75">نعتذر، امتلأت المقاعد قبل إتمام الدفع. سيتواصل معكم فريق سُراد بخصوص الدورة القادمة.</p>
        </div>
      </section>
    );
  }
  const { payment } = checkout;
  const origin = await siteOrigin();

  return (
    <section className="mx-auto max-w-2xl px-4 py-10 md:py-14">
      <Link href="/account" className="text-sm font-bold text-ink/60">
        → العودة لحسابي
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-navy-900">خطوة أخيرة… ومقعد {app.child.firstName} محجوز ✨</h1>
      <p className="mt-2 text-ink/75">برنامج {programName(app.programSlug)}</p>

      <div className="card mt-6">
        <PriceBreakdown p={payment} />
        <p className="mt-4 text-sm text-ink/60">الأسعار بالريال السعودي. تصدر الفاتورة تلقائيًا بعد نجاح الدفع.</p>
      </div>

      <div className="card mt-6">
        <h2 className="text-xl font-bold text-navy-900">ادفع بأمان</h2>
        <p className="mt-1 text-sm text-ink/70">مدى · فيزا · ماستركارد. بيانات البطاقة تذهب مباشرة إلى بوابة الدفع ميسّر ولا نحفظها لدينا.</p>
        {moyasarTestMode() ? (
          <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
            وضع تجريبي: لن يُخصم أي مبلغ حقيقي. استخدم بطاقة الاختبار 4111 1111 1111 1111 بأي تاريخ مستقبلي وأي CVC.
          </p>
        ) : null}
        <div className="mt-5">
          {moyasarConfigured() ? (
            <PaymentForm
              paymentRef={payment.id}
              applicationId={app.id}
              amountHalalas={payment.amountHalalas}
              description={`SARAD ${app.programSlug} - ${app.id}`}
              publishableKey={process.env.NEXT_PUBLIC_MOYASAR_PUBLISHABLE_KEY!}
              callbackUrl={`${origin}/payments/callback/${payment.id}`}
            />
          ) : (
            <p className="rounded-xl bg-ivory-200 p-4 text-ink/75">
              الدفع الإلكتروني غير مفعّل بعد. سنفعّله قريبًا، وسنبلغك فور جاهزيته.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
