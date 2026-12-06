import Image from "next/image";
import Link from "next/link";
import { joinSteps, outcomes, programNumbers, programs, stages, faqs } from "@/content/programs";
import { ProgramCard } from "@/components/ProgramCard";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-900 text-ivory">
        <Image
          src="/images/kids-activity.jpg"
          alt="أطفال يشاركون في نشاط تفاعلي مع سُراد"
          fill
          priority
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-navy-900 via-navy-900/85 to-navy-900/40" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <p className="mb-4 inline-block rounded-full border border-gold-500/40 px-4 py-1 text-sm text-gold-300">
            برنامج القيم · جدة · من 8 إلى 16 سنة
          </p>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl">
            <span className="gold-text">قيمٌ تكبر معه…</span>
            <br />
            وأثرٌ يبقى
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ivory/85">
            ورش وألعاب ومشاريع حضورية تبني شخصية متوازنة وواثقة وهادئة، في رحلة ممتعة يعيشها طفلك مع فريق سُراد.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/diagnostic" className="btn-gold text-lg">
              اكتشف البرنامج الأنسب لطفلك في 3 دقائق
            </Link>
            <Link href="/programs" className="btn-outline">
              تعرّف على البرامج
            </Link>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-10 text-center">
          <h2 className="section-title">ثلاثة برامج… وتسع قيم</h2>
          <p className="mt-3 text-ink/70">كل برنامج يركّز على ثلاث قيم يعيشها طفلك فهمًا وتطبيقًا.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {programs.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
      </section>

      {/* Journey */}
      <section className="bg-navy-900 py-16 text-ivory">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-bold md:text-3xl">
            كل قيمة <span className="gold-text">رحلة من ثلاث محطات</span>
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {stages.map((s, i) => (
              <li key={s.name} className="rounded-2xl border border-gold-500/25 bg-navy-800 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 text-xl font-bold text-navy-900">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-2xl font-bold text-gold-300">{s.name}</h3>
                <p className="text-sm text-ivory/60">{s.kind}</p>
                <p className="mt-3 leading-7 text-ivory/85">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Numbers */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="section-title text-center">البرنامج بالأرقام</h2>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {programNumbers.map((n) => (
            <li key={n.label} className="card text-center">
              <p className="text-4xl font-bold text-gold-700">{n.value}</p>
              <p className="mt-2 text-sm text-ink/75">{n.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* How to join */}
      <section className="bg-ivory-200/60 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title text-center">أربع خطوات للانضمام</h2>
          <p className="mt-3 text-center font-bold text-gold-700">لا تدفع إلا بعد قبول طفلك.</p>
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
            <Link href="/diagnostic" className="btn-navy">
              ابدأ الخطوة الأولى الآن
            </Link>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
          <Image src="/images/event-night.jpg" alt="فعالية من فعاليات سُراد" fill className="object-cover" />
        </div>
        <div>
          <h2 className="section-title">ماذا يحمل طفلك معه في النهاية؟</h2>
          <ul className="mt-6 space-y-4">
            {outcomes.map((o) => (
              <li key={o.title} className="flex gap-4">
                <span aria-hidden className="mt-1 text-2xl text-gold-500">✦</span>
                <div>
                  <h3 className="font-bold text-navy-900">{o.title}</h3>
                  <p className="text-ink/75">{o.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="section-title text-center">أسئلة يسألها الأهالي</h2>
          <div className="mt-8 space-y-3">
            {faqs.slice(0, 4).map((f) => (
              <details key={f.q} className="card group">
                <summary className="cursor-pointer list-none font-bold text-navy-900">
                  <span className="ml-2 text-gold-500 group-open:hidden">+</span>
                  <span className="ml-2 hidden text-gold-500 group-open:inline">−</span>
                  {f.q}
                </summary>
                <p className="mt-3 leading-7 text-ink/80">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/faq" className="btn-navy">
              كل الأسئلة
            </Link>
            <Link href="/contact" className="inline-flex items-center rounded-full border border-navy-900 px-6 py-3 font-bold text-navy-900">
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
