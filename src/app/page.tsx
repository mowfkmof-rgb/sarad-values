import Image from "next/image";
import Link from "next/link";
import { audience, outsideTheField, partnership, sarad, services } from "@/content/sarad";

export default function HomePage() {
  return (
    <div className="bg-navy-950 text-ivory">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/4 h-[32rem] w-[32rem] rounded-full bg-gold-500/15 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-20 h-[28rem] w-[28rem] rounded-full bg-[#3a6ea5]/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1 text-sm text-gold-300">
              ✦ تصميم وتنظيم الفعاليات · {sarad.city}
            </span>
            <h1 className="mt-6 text-5xl font-bold leading-[1.15] md:text-7xl">
              نصنع الحدث…
              <br />
              <span className="gold-text">ونترك الأثر</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ivory/80">{sarad.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn-gold text-lg shadow-[0_10px_40px_-10px] shadow-gold-500/60">
                اطلب عرضًا لجهتك
              </Link>
              <Link href="/services" className="btn-outline">
                اكتشف خدماتنا
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/75">
              {sarad.points.map((p) => (
                <li key={p}>
                  <span className="text-gold-500">●</span> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative grid grid-cols-5 grid-rows-5 gap-3 md:h-[30rem]">
            <div className="relative col-span-3 row-span-5 min-h-72 overflow-hidden rounded-[2rem] border border-gold-500/30 shadow-2xl shadow-black/50">
              <Image src="/images/sarad/show.jpg" alt="لاعبون في تجربة «استوديو سُراد» للمسابقات" fill priority className="object-cover" sizes="(min-width: 768px) 30vw, 60vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
              <span className="absolute bottom-4 right-4 rounded-full border border-gold-500/50 bg-navy-950/70 px-3 py-1 text-xs font-bold tracking-widest text-gold-300 backdrop-blur">
                SARAD EVENTS
              </span>
            </div>
            <div className="relative col-span-2 row-span-3 overflow-hidden rounded-3xl border border-ivory/10">
              <Image src="/images/sarad/experience.jpg" alt="مشارك في تجربة واقع افتراضي" fill className="object-cover" sizes="20vw" />
            </div>
            <div className="relative col-span-2 row-span-2 overflow-hidden rounded-3xl border border-ivory/10">
              <Image src="/images/sarad/fest.jpg" alt="أجواء مهرجان شبابي مسائي" fill className="object-cover" sizes="20vw" />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-t border-ivory/5 bg-navy-900 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <span className="rounded-full border border-gold-500/40 px-4 py-1 text-sm text-gold-300">خدماتنا</span>
            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              ثلاثة مسارات… <span className="gold-text">ورؤية واحدة</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-8 text-ivory/70">
              لكل مناسبة مسارها: منافسة تشعل الحماس، أو تجربة يعيشها المشارك بنفسه، أو مهرجان يجمع كل ذلك في مكان واحد.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group relative overflow-hidden rounded-3xl border border-ivory/10 bg-navy-950 transition hover:-translate-y-1 hover:border-gold-500/60"
              >
                <div className="relative h-48">
                  <Image src={s.image} alt="" fill className="object-cover opacity-75 transition group-hover:opacity-95" sizes="(min-width: 768px) 33vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent" />
                  <span className="absolute left-5 top-4 text-5xl font-bold text-ivory/25">0{i + 1}</span>
                </div>
                <div className="p-6 pt-2">
                  <p className="text-xs font-bold tracking-widest text-ivory/50" dir="ltr">{s.nameEn}</p>
                  <h3 className="mt-1 text-2xl font-bold text-gold-300">{s.name}</h3>
                  <p className="mt-3 leading-7 text-ivory/80">{s.short}</p>
                  <p className="mt-5 font-bold text-ivory group-hover:text-gold-300">اعرف أكثر ←</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Self Studio as a service */}
          <Link
            href="/studio"
            className="group mt-6 grid overflow-hidden rounded-3xl border border-gold-500/40 bg-gradient-to-l from-navy-800 to-navy-950 transition hover:border-gold-500 md:grid-cols-5"
          >
            <div className="relative h-52 md:col-span-2 md:h-auto">
              <Image src="/images/kids-activity.jpg" alt="أطفال في نشاط تفاعلي" fill className="object-cover" sizes="(min-width: 768px) 40vw, 100vw" />
              <span className="absolute right-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-navy-900">للأسر · التسجيل مفتوح</span>
            </div>
            <div className="p-8 md:col-span-3">
              <p className="text-xs font-bold tracking-widest text-ivory/50" dir="ltr">SELF STUDIO</p>
              <h3 className="mt-1 text-3xl font-bold">
                استوديو الذات: <span className="gold-text">القيم لا تُحفظ… بل تُعاش</span>
              </h3>
              <p className="mt-3 max-w-xl leading-8 text-ivory/80">
                برنامج القيم للأعمار من 8 إلى 16 سنة في جدة، بثلاثة برامج تفاعلية: وعي، وتمكين، واتزان. بالشراكة مع معهد الشبل الإبداعي للتدريب.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full border border-gold-500/40 px-3 py-1 text-gold-300">اختبار تشخيصي مجاني</span>
                <span className="rounded-full border border-gold-500/40 px-3 py-1 text-gold-300">تسجيل ودفع إلكتروني</span>
                <span className="rounded-full border border-gold-500/40 px-3 py-1 text-gold-300">تقرير وشهادة</span>
              </div>
              <p className="mt-6 font-bold text-gold-300">ادخل استوديو الذات ←</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Outside the field */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="grid items-end gap-6 md:grid-cols-2">
          <div>
            <span className="rounded-full border border-gold-500/40 px-4 py-1 text-sm text-gold-300">{outsideTheField.tagline}</span>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">
              برنامج <span className="gold-text">«خارج الملعب»</span>
            </h2>
          </div>
          <p className="leading-8 text-ivory/75">{outsideTheField.description}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {outsideTheField.experiences.map((e) => (
            <article key={e.key} className="overflow-hidden rounded-3xl border border-ivory/10 bg-navy-900">
              <div className="relative aspect-square">
                <Image src={e.image} alt={`تجربة ${e.name}`} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
                <span className="absolute bottom-3 right-4 text-xs font-bold tracking-widest text-gold-300" dir="ltr">{e.nameEn}</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold">{e.name}</h3>
                <p className="mt-2 leading-7 text-ivory/75">{e.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {outsideTheField.facts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-gold-500/25 bg-navy-900/60 p-5 text-center">
              <p className="text-sm text-ivory/60">{f.label}</p>
              <p className="mt-1 text-lg font-bold text-gold-300">{f.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/services/experience#outside-the-field" className="btn-outline">
            تفاصيل البرنامج ونماذج التقديم
          </Link>
        </div>
      </section>

      {/* Who we serve */}
      <section className="border-y border-ivory/5 bg-navy-900 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-center">
            <span className="rounded-full border border-gold-500/40 px-4 py-1 text-sm text-gold-300">لمن نقدّم خدماتنا</span>
            <h2 className="mt-5 text-3xl font-bold md:text-4xl">من الملعب… إلى المدرسة والمهرجان</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-8 text-ivory/70">{audience.ages}</p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {audience.segments.map((s) => (
              <li key={s.title} className="rounded-3xl border border-ivory/10 bg-navy-950/50 p-6">
                <span aria-hidden className="text-3xl">{s.icon}</span>
                <h3 className="mt-3 text-lg font-bold text-gold-300">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ivory/70">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Vision / mission / values */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 className="text-center text-3xl font-bold md:text-4xl">
          ما الذي يحرّك <span className="gold-text">سُراد</span>؟
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-ivory/10 bg-navy-900 p-7">
            <p className="text-sm font-bold text-gold-300">رؤيتنا</p>
            <p className="mt-3 text-lg leading-8">{sarad.vision}</p>
          </div>
          <div className="rounded-3xl border border-ivory/10 bg-navy-900 p-7">
            <p className="text-sm font-bold text-gold-300">رسالتنا</p>
            <p className="mt-3 text-lg leading-8">{sarad.mission}</p>
          </div>
          <div className="rounded-3xl border border-ivory/10 bg-navy-900 p-7">
            <p className="text-sm font-bold text-gold-300">قيمنا</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {sarad.values.map((v) => (
                <li key={v} className="rounded-full border border-gold-500/30 px-3 py-1 text-sm text-gold-300">{v}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 text-center text-lg text-ivory/70">«{sarad.valuesLine}»</p>
      </section>

      {/* Call to action */}
      <section className="px-4 pb-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-gold-500/40 bg-gradient-to-br from-navy-800 to-navy-950 p-8 md:p-14">
          <span aria-hidden className="absolute -left-6 -top-10 text-[12rem] font-bold leading-none text-ivory/[0.04]">س</span>
          <div className="relative grid items-center gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <h2 className="text-3xl font-bold leading-snug md:text-4xl">
                عندك مناسبة أو أكاديمية أو مدرسة؟ <span className="gold-text">خلّنا نصمم لها تجربة لا تُنسى.</span>
              </h2>
              <p className="mt-4 leading-8 text-ivory/75">{partnership.text}</p>
            </div>
            <div className="flex flex-col gap-3">
              <Link href="/quote" className="btn-gold text-lg">اطلب عرضًا الآن</Link>
              <Link href="/contact" className="btn-outline">تواصل معنا</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
