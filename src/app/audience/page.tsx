import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { audience, partnership } from "@/content/sarad";

export const metadata: Metadata = { title: "لمن نقدّم خدماتنا" };

export default function AudiencePage() {
  return (
    <>
      <PageHero title="لمن نقدّم خدماتنا؟" subtitle={audience.clients} image="/images/sarad/registration.jpg" />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { t: "الفئات العمرية", d: audience.ages },
            { t: "أماكن التنفيذ", d: audience.places },
            { t: "العملاء المستهدفون", d: audience.clients },
          ].map((x) => (
            <div key={x.t} className="card">
              <h2 className="text-xl font-bold text-navy-900">{x.t}</h2>
              <p className="mt-2 leading-7 text-ink/75">{x.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 rounded-2xl border-r-4 border-gold-500 bg-white px-5 py-4 font-bold text-navy-900">{audience.edge}</p>

        <h2 className="section-title mt-16">ماذا نقدّم لكل جهة؟</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audience.segments.map((s) => (
            <li key={s.title} className="card">
              <span aria-hidden className="text-3xl">{s.icon}</span>
              <h3 className="mt-2 text-xl font-bold text-navy-900">{s.title}</h3>
              <p className="mt-2 leading-7 text-ink/75">{s.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-navy-900 py-16 text-ivory">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold text-gold-300">الشراكات والدعم</p>
            <h2 className="mt-2 text-3xl font-bold">لماذا تستحق سُراد الشراكة؟</h2>
            <p className="mt-4 leading-8 text-ivory/80">{partnership.text}</p>
          </div>
          <ul className="space-y-3 self-center">
            {partnership.points.map((p) => (
              <li key={p} className="flex gap-3 rounded-2xl border border-gold-500/25 bg-navy-950/50 px-5 py-4">
                <span className="text-gold-500">✦</span> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto mt-10 flex max-w-6xl flex-wrap gap-3 px-4">
          <Link href="/quote" className="btn-gold">اطلب عرضًا</Link>
          <Link href="/contact" className="btn-outline">تواصل معنا</Link>
        </div>
      </section>
    </>
  );
}
