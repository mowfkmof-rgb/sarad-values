import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { joinSteps, programs } from "@/content/programs";
import { getSettings } from "@/lib/settings";
import { formatSar } from "@/content/settings";

export const metadata: Metadata = { title: "الرسوم والتسجيل" };

export const dynamic = "force-dynamic";

export default async function FeesPage() {
  const { pricing, programRuns } = await getSettings();
  const sibling = pricing.pricePerProgramSar * (1 - pricing.siblingDiscountPercent / 100);
  return (
    <>
      <PageHero
        title="الرسوم والتسجيل"
        subtitle="رسوم واضحة تشمل كل شيء: اللقاءات والورش والمسابقات والرحلة وحفل الختام والهدية والشهادة والتقرير."
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {programs.map((p) => (
            <div key={p.slug} className="card text-center">
              <h2 className="text-2xl font-bold text-navy-900">{p.name}</h2>
              <p className="text-sm text-ink/60">«{p.motto}»</p>
              {programRuns[p.slug].startDate ? (
                <p className="mt-2 text-sm text-ink/75">يبدأ: {programRuns[p.slug].startDate}</p>
              ) : null}
              <p className="mt-6 text-4xl font-bold text-gold-700">{formatSar(pricing.pricePerProgramSar)}</p>
              <p className="mt-1 text-sm text-ink/60">
                {pricing.vatEnabled ? `للبرنامج كاملًا + ضريبة القيمة المضافة ${pricing.vatPercent}%` : "للبرنامج كاملًا"}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="card">
            <h3 className="text-lg font-bold text-navy-900">الباقة والخصومات</h3>
            <ul className="mt-3 space-y-2 text-ink/80">
              {pricing.threeProgramsBundleSar > 0 ? (
                <li className="rounded-xl bg-gold-300/30 p-3 font-bold text-navy-900">
                  ⭐ باقة البرامج الثلاثة: {formatSar(pricing.threeProgramsBundleSar)} بدل {formatSar(pricing.pricePerProgramSar * 3)}
                </li>
              ) : null}
              {pricing.siblingDiscountPercent > 0 ? (
                <li>
                  الأخ الثاني فأكثر: خصم {pricing.siblingDiscountPercent}% ({formatSar(sibling)} للبرنامج)
                </li>
              ) : null}
              {pricing.twoProgramsDiscountPercent > 0 ? <li>برنامجان لنفس الطفل: خصم {pricing.twoProgramsDiscountPercent}%</li> : null}
            </ul>
          </div>
          <div className="card">
            <h3 className="text-lg font-bold text-navy-900">طرق الدفع</h3>
            <p className="mt-3 text-ink/80">دفع إلكتروني آمن عبر مدى وفيزا وماستركارد، مع فاتورة بالريال السعودي.</p>
            <p className="mt-2 font-bold text-gold-700">الدفع بعد قبول طفلك في المقابلة فقط.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title text-center">خطوات التسجيل</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {joinSteps.map((s, i) => (
              <li key={s.title} className="card">
                <span className="text-sm font-bold text-gold-700">الخطوة {i + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink/75">{s.description}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <Link href="/diagnostic" className="btn-gold text-lg">
              ابدأ بالاختبار التشخيصي
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
