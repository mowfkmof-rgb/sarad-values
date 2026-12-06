import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { programNumbers, programs, stages } from "@/content/programs";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = programs.find((x) => x.slug === slug);
  return { title: p ? `برنامج ${p.name}` : "البرنامج" };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) notFound();
  const run = (await getSettings()).programRuns[program.slug];

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-ivory">
        <Image src={program.image} alt="" fill priority className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-l from-navy-900 to-navy-900/50" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-24">
          <p className="text-gold-300">برنامج</p>
          <h1 className="text-5xl font-bold md:text-6xl">
            <span className="gold-text">{program.name}</span>
          </h1>
          <p className="mt-2 text-2xl">«{program.motto}»</p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ivory/85">{program.summary}</p>
          {run.startDate || run.schedule ? (
            <div className="mt-6 inline-flex flex-wrap gap-x-6 gap-y-2 rounded-2xl bg-white/10 px-5 py-3 text-ivory/90">
              {run.startDate ? <span>📅 يبدأ: {run.startDate}</span> : null}
              {run.schedule ? <span>🕓 {run.schedule}</span> : null}
              {run.location ? <span>📍 {run.location}</span> : null}
              {run.seats > 0 ? <span>👥 {run.seats} مقعدًا فقط</span> : null}
            </div>
          ) : null}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="section-title">قيم البرنامج</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {program.values.map((v) => (
            <li key={v.name} className="card border-t-4 border-t-gold-500">
              <h3 className="text-2xl font-bold text-navy-900">{v.name}</h3>
              <p className="mt-2 leading-7 text-ink/80">{v.description}</p>
              <ol className="mt-4 space-y-1 text-sm text-ink/70">
                {stages.map((s) => (
                  <li key={s.name}>
                    <span className="font-bold text-gold-700">{s.name}:</span> {s.kind}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title">البرنامج بالأرقام</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {programNumbers.map((n) => (
              <li key={n.label} className="card text-center">
                <p className="text-4xl font-bold text-gold-700">{n.value}</p>
                <p className="mt-2 text-sm text-ink/75">{n.label}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link href="/diagnostic" className="btn-gold">
              هل يناسب طفلي؟ ابدأ الاختبار
            </Link>
            <Link href="/fees" className="btn-navy">
              الرسوم والتسجيل
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
