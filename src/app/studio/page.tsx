import Image from "next/image";
import Link from "next/link";
import { faqs, joinSteps, outcomes, programNumbers, programs, stages } from "@/content/programs";
import type { Metadata } from "next";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "استوديو الذات: برنامج القيم",
  description: "استوديو الذات: برنامج قيم تفاعلي في جدة للأعمار من 8 إلى 16، بإشراف مؤسسة سُراد لتنظيم الفعاليات وبالشراكة مع معهد الشبل الإبداعي للتدريب.",
};

export const dynamic = "force-dynamic";

const pains = [
  { q: "يقضي على الجوال أكثر مما تتمنى؟", program: "وعي" },
  { q: "يتردد كثيرًا ويقول «ما أقدر»؟", program: "تمكين" },
  { q: "يغضب بسرعة ويصعب عليه أن يهدأ؟", program: "اتزان" },
];

const outcomeIcons = ["🎓", "🎁", "📊"];

export default async function StudioPage() {
  const { programRuns } = await getSettings();
  const start = Object.values(programRuns).find((r) => r.startDate)?.startDate;

  return (
    <div className="bg-navy-950 text-ivory">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/4 h-[32rem] w-[32rem] rounded-full bg-gold-500/15 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-20 h-[28rem] w-[28rem] rounded-full bg-[#3a6ea5]/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1 text-gold-300">✦ تجربة قيم حيّة · من 8 إلى 16 سنة</span>
              <span className="rounded-full border border-ivory/20 px-4 py-1 text-ivory/80">{start ? `📅 الانطلاقة: ${start}` : "📅 التسجيل مفتوح الآن"}</span>
            </div>
            <h1 className="mt-6 text-5xl font-bold leading-[1.15] md:text-7xl">
              القيم لا تُحفظ…
              <br />
              <span className="gold-text">بل تُعاش</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ivory/80">
              في استوديو الذات يعيش طفلك القيمة في مواقف حقيقية وألعاب ومشاريع، ويكتشف أجمل ما فيه، عبر 3 برامج تفاعلية حضورية في جدة.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/diagnostic" className="btn-gold text-lg shadow-[0_10px_40px_-10px] shadow-gold-500/60">
                اكتشف برنامج طفلك في 3 دقائق
              </Link>
              <Link href="/programs" className="btn-outline">
                تعرّف على البرامج
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/75">
              <li><span className="text-gold-500">●</span> 3 برامج تفاعلية</li>
              <li><span className="text-gold-500">●</span> لقاءات حضورية أسبوعية</li>
              <li><span className="text-gold-500">●</span> شهادة وتقرير لولي الأمر</li>
            </ul>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold-500/30 shadow-2xl shadow-black/50 md:rotate-2">
              <Image src="/images/kids-activity.jpg" alt="أطفال يشاركون في نشاط تفاعلي مع سُراد" fill priority className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
              <span className="absolute bottom-5 right-5 rounded-full border border-gold-500/50 bg-navy-950/70 px-4 py-1.5 text-xs font-bold tracking-widest text-gold-300 backdrop-blur">
                SELF STUDIO · ON AIR
              </span>
            </div>
            <div className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-ivory/10 bg-navy-800/90 p-4 shadow-xl backdrop-blur sm:block">
              <p className="text-3xl font-bold text-gold-300">9</p>
              <p className="text-xs text-ivory/70">قيم في 3 برامج</p>
            </div>
          </div>
        </div>
      </section>

      {/* Before you start */}
      <section className="border-t border-ivory/5 bg-navy-900 py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
          <div>
            <span className="rounded-full border border-gold-500/40 px-4 py-1 text-sm text-gold-300">قبل ما تبدأ</span>
            <h2 className="mt-5 text-3xl font-bold leading-snug md:text-4xl">طفلك يكبر بسرعة… فهل تلاحظ عليه شيئًا من هذا؟</h2>
            <ul className="mt-6 space-y-3">
              {pains.map((p) => (
                <li key={p.q} className="flex items-center justify-between gap-3 rounded-2xl border border-ivory/10 bg-navy-950/40 px-4 py-3">
                  <span className="flex items-center gap-3">
                    <span className="text-gold-500">◉</span> {p.q}
                  </span>
                  <span className="shrink-0 rounded-full bg-gold-500/15 px-3 py-1 text-xs font-bold text-gold-300">برنامج {p.program}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/diagnostic"
            className="group relative block overflow-hidden rounded-3xl border border-gold-500/40 bg-gradient-to-br from-navy-800 to-navy-950 p-8 transition hover:border-gold-500"
          >
            <span aria-hidden className="absolute -left-4 -top-6 text-[9rem] font-bold leading-none text-ivory/[0.04]">س</span>
            <p className="relative text-2xl font-bold leading-relaxed md:text-3xl">
              جهّزنا لطفلك في استوديو الذات رحلة ممتعة… <span className="gold-text">يعيش فيها القيمة، مو بس يسمع عنها.</span>
            </p>
            <p className="relative mt-6 font-bold text-gold-300">
              ابدأ بالاختبار التشخيصي المجاني <span className="inline-block transition group-hover:-translate-x-1">←</span>
            </p>
          </Link>
        </div>
      </section>

      {/* Programs */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="text-center">
          <span className="rounded-full border border-gold-500/40 px-4 py-1 text-sm text-gold-300">3 مسارات تفاعلية</span>
          <h2 className="mt-5 text-3xl font-bold md:text-4xl">
            ثلاثة برامج… <span className="gold-text">وتسع قيم</span>
          </h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {programs.map((p, i) => (
            <Link
              key={p.slug}
              href={`/programs/${p.slug}`}
              className="group relative overflow-hidden rounded-3xl border border-ivory/10 bg-navy-900 transition hover:-translate-y-1 hover:border-gold-500/60"
            >
              <div className="relative h-48">
                <Image src={p.image} alt="" fill className="object-cover opacity-70 transition group-hover:opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
                <span className="absolute left-5 top-4 text-5xl font-bold text-ivory/20">0{i + 1}</span>
              </div>
              <div className="p-6 pt-2">
                <h3 className="text-3xl font-bold text-gold-300">{p.name}</h3>
                <p className="text-sm text-ivory/60">«{p.motto}»</p>
                <p className="mt-3 leading-7 text-ivory/80">{p.tagline}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.values.map((v) => (
                    <li key={v.name} className="rounded-full border border-gold-500/30 px-3 py-1 text-sm text-gold-300">
                      {v.name}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 font-bold text-ivory group-hover:text-gold-300">تفاصيل البرنامج ←</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Journey */}
      <section className="bg-navy-900 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold md:text-4xl">
            كل قيمة <span className="gold-text">رحلة من ثلاث محطات</span>
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {stages.map((s, i) => (
              <li key={s.name} className="relative rounded-3xl border border-ivory/10 bg-navy-950/50 p-6">
                <span className="text-6xl font-bold text-gold-500/25">0{i + 1}</span>
                <h3 className="mt-1 text-2xl font-bold text-gold-300">{s.name}</h3>
                <p className="text-sm text-ivory/55">{s.kind}</p>
                <p className="mt-3 leading-7 text-ivory/80">{s.description}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {programNumbers.map((n) => (
              <li key={n.label} className="rounded-2xl border border-ivory/10 p-4 text-center">
                <p className="text-3xl font-bold text-gold-300">{n.value}</p>
                <p className="mt-1 text-xs text-ivory/65">{n.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Outcomes */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 className="text-center text-3xl font-bold md:text-4xl">
          ماذا يحمل طفلك <span className="gold-text">في النهاية؟</span>
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {outcomes.map((o, i) => (
            <li key={o.title} className="rounded-3xl border border-ivory/10 bg-gradient-to-b from-navy-800 to-navy-900 p-7">
              <span className="text-4xl">{outcomeIcons[i] ?? "✦"}</span>
              <h3 className="mt-4 text-xl font-bold text-gold-300">{o.title}</h3>
              <p className="mt-2 leading-7 text-ivory/75">{o.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* How to join */}
      <section className="bg-navy-900 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold md:text-4xl">أربع خطوات للانضمام</h2>
          <p className="mt-3 text-center font-bold text-gold-300">لا تدفع إلا بعد قبول طفلك.</p>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {joinSteps.map((s, i) => (
              <li key={s.title} className="rounded-3xl border border-ivory/10 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 font-bold text-navy-900">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ivory/70">{s.description}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <Link href="/diagnostic" className="btn-gold text-lg">
              سجّل مكان طفلك الآن
            </Link>
          </div>
        </div>
      </section>

      {/* Organizer */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-center text-sm text-gold-300">الجهات المنظّمة والشريكة</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="flex items-center gap-6 rounded-3xl border border-ivory/10 bg-navy-900 p-6">
            <Image src="/images/sarad-logo-full.png" alt="سُراد" width={110} height={110} className="h-auto w-24" />
            <div>
              <p className="text-sm text-gold-300">الجهة المنظّمة</p>
              <h3 className="text-2xl font-bold">مؤسسة سُراد لتنظيم الفعاليات</h3>
              <p className="mt-1 text-ivory/70">نصنع الحدث… ونترك الأثر.</p>
            </div>
          </div>
          <div className="flex items-center gap-6 rounded-3xl border border-ivory/10 bg-navy-900 p-6">
            <span aria-hidden className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-gold-500/30 text-3xl">🏅</span>
            <div>
              <p className="text-sm text-gold-300">بالشراكة مع</p>
              <h3 className="text-2xl font-bold">معهد الشبل الإبداعي للتدريب</h3>
              <p className="mt-1 text-ivory/70">التابع للمؤسسة العامة للتدريب التقني والمهني</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ivory/5 bg-navy-900 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-center text-3xl font-bold">أسئلة يسألها الأهالي</h2>
          <div className="mt-8 space-y-3">
            {faqs.slice(0, 4).map((f) => (
              <details key={f.q} className="group rounded-2xl border border-ivory/10 bg-navy-950/40 p-5">
                <summary className="cursor-pointer list-none font-bold">
                  <span className="ml-2 text-gold-500 group-open:hidden">+</span>
                  <span className="ml-2 hidden text-gold-500 group-open:inline">−</span>
                  {f.q}
                </summary>
                <p className="mt-3 leading-7 text-ivory/75">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/faq" className="btn-outline">كل الأسئلة</Link>
            <Link href="/contact" className="btn-gold">تواصل معنا</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
