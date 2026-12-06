import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "تم استلام طلبك", robots: { index: false } };

export default function QuoteThanksPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center">
      <div className="card">
        <p aria-hidden className="text-6xl">🎉</p>
        <h1 className="mt-4 text-3xl font-bold text-navy-900">وصلنا طلبك، شكرًا لك!</h1>
        <p className="mt-4 leading-8 text-ink/75">سيتواصل معك فريق سُراد قريبًا لمناقشة التفاصيل وإرسال العرض المناسب.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-navy">العودة للرئيسية</Link>
          <Link href="/services" className="btn-gold">تصفّح خدماتنا</Link>
        </div>
      </div>
    </section>
  );
}
