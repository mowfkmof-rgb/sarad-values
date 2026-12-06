import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { outsideTheField, serviceBySlug, services } from "@/content/sarad";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  return s ? { title: s.name, description: s.summary } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <PageHero title={s.name} subtitle={s.summary} image={s.image} />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <p className="text-xs font-bold tracking-widest text-gold-700" dir="ltr">{s.nameEn}</p>
          <h2 className="section-title mt-1">التعريف بالمسار</h2>
          {s.about.map((p) => (
            <p key={p} className="mt-4 leading-8 text-ink/80">{p}</p>
          ))}
        </div>
        <div className="rounded-3xl bg-navy-900 p-8 text-ivory">
          <h2 className="text-2xl font-bold text-gold-300">فلسفة المسار</h2>
          <ul className="mt-4 space-y-4">
            {s.philosophy.map((p) => (
              <li key={p} className="flex gap-3 leading-7">
                <span className="text-gold-500">✦</span> {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title">مجالات وخدمات {s.name}</h2>
          <p className="mt-3 text-ink/70">{s.areasIntro}</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {s.areas.map((a, i) => (
              <li key={a.title} className="card">
                <span className="text-sm font-bold text-gold-700">0{i + 1}</span>
                <h3 className="mt-1 text-xl font-bold text-navy-900">{a.title}</h3>
                <p className="mt-2 leading-7 text-ink/75">{a.text}</p>
              </li>
            ))}
          </ul>
          {s.value ? (
            <p className="mt-8 rounded-2xl border-r-4 border-gold-500 bg-ivory px-5 py-4 leading-8 text-ink/80">
              <span className="font-bold text-navy-900">القيمة المقدمة: </span>
              {s.value}
            </p>
          ) : null}
        </div>
      </section>

      {s.slug === "experience" ? <OutsideTheField /> : null}

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy-900 p-8 text-ivory md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold">
              مهتم بـ<span className="gold-text">{s.name}</span>؟
            </h2>
            <p className="mt-2 text-ivory/75">عبّئ نموذج الطلب، ويتواصل معك فريق سُراد بعرض مناسب لجهتك.</p>
          </div>
          <Link href={`/quote?service=${s.slug}`} className="btn-gold text-lg">اطلب عرضًا</Link>
        </div>
        <h2 className="mt-14 text-xl font-bold text-navy-900">مسارات أخرى</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="card transition hover:-translate-y-0.5">
              <p className="text-lg font-bold text-navy-900"><span aria-hidden>{o.icon}</span> {o.name}</p>
              <p className="mt-1 text-sm text-ink/65">{o.short}</p>
            </Link>
          ))}
          <Link href="/studio" className="card transition hover:-translate-y-0.5">
            <p className="text-lg font-bold text-navy-900"><span aria-hidden>🌱</span> استوديو الذات</p>
            <p className="mt-1 text-sm text-ink/65">برنامج القيم للأعمار من 8 إلى 16 سنة.</p>
          </Link>
        </div>
      </section>
    </>
  );
}

function OutsideTheField() {
  const o = outsideTheField;
  return (
    <section id="outside-the-field" className="scroll-mt-28 bg-navy-950 py-16 text-ivory">
      <div className="mx-auto max-w-6xl px-4">
        <span className="rounded-full border border-gold-500/40 px-4 py-1 text-sm text-gold-300">{o.tagline}</span>
        <h2 className="mt-5 text-3xl font-bold md:text-5xl">
          برنامج <span className="gold-text">«{o.name}»</span>
        </h2>
        <p className="mt-4 max-w-3xl leading-8 text-ivory/80">{o.description}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {o.facts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-gold-500/25 bg-navy-900 p-5">
              <p className="text-sm text-ivory/60">{f.label}</p>
              <p className="mt-1 text-lg font-bold text-gold-300">{f.value}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-14 text-2xl font-bold">التجارب الثلاث</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {o.experiences.map((e) => (
            <article key={e.key} className="overflow-hidden rounded-3xl border border-ivory/10 bg-navy-900">
              <div className="relative aspect-[4/3]">
                <Image src={e.image} alt={`تجربة ${e.name}`} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
              </div>
              <div className="p-6">
                <p className="text-xs font-bold tracking-widest text-gold-300" dir="ltr">{e.nameEn}</p>
                <h4 className="mt-1 text-2xl font-bold">{e.name}</h4>
                <p className="mt-2 leading-7 text-ivory/75">{e.text}</p>
                <ul className="mt-4 space-y-1 text-sm text-ivory/80">
                  {e.points.map((p) => (
                    <li key={p}><span className="text-gold-500">●</span> {p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mt-14 text-2xl font-bold">كيف نقدّم «خارج الملعب»؟</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {o.models.map((m, i) => (
            <div key={m.name} className="rounded-3xl border border-gold-500/30 bg-gradient-to-br from-navy-800 to-navy-950 p-7">
              <p className="text-sm font-bold text-gold-300">النموذج {i === 0 ? "الأول" : "الثاني"}</p>
              <h4 className="mt-1 text-2xl font-bold">{m.name}</h4>
              <p className="mt-1 text-gold-300">⏱ {m.duration}</p>
              <p className="mt-3 leading-7 text-ivory/80">{m.text}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-14 text-2xl font-bold">أثر التجارب على الأكاديمية</h3>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {o.impact.map((p) => (
            <li key={p} className="flex gap-3 rounded-2xl bg-navy-900 px-5 py-4 leading-7">
              <span className="text-gold-500">✔</span> {p}
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Link href="/quote?service=experience" className="btn-gold text-lg">اطلب «خارج الملعب» لأكاديميتك</Link>
        </div>
      </div>
    </section>
  );
}
