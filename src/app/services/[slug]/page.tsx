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

  return (
    <>
      <PageHero title={s.name} subtitle={s.summary} image={s.image} />

      <section className="mx-auto max-w-4xl px-6 py-20">
        <p className="text-lg leading-9 text-ink/75">{s.about[0]}</p>
        <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {s.areas.map((a) => (
            <li key={a.title}>
              <h2 className="text-lg font-bold text-navy-900">{a.title}</h2>
              <p className="mt-1 leading-7 text-ink/65">{a.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {s.slug === "experience" ? <OutsideTheField /> : null}

      <section className="px-6 py-20 text-center">
        <Link href={`/quote?service=${s.slug}`} className="btn-gold">اطلب عرضًا</Link>
      </section>
    </>
  );
}

function OutsideTheField() {
  const o = outsideTheField;
  return (
    <section id="outside-the-field" className="scroll-mt-28 bg-navy-950 py-20 text-ivory">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-sm text-gold-300">{o.tagline}</p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">«{o.name}»</h2>
        <p className="mt-4 max-w-2xl leading-8 text-ivory/70">
          يوم مختلف عن التدريب لأكاديميات الرياضة، للأعمار من 6 إلى 18 سنة، في الملعب أو القاعة.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {o.experiences.map((e) => (
            <article key={e.key}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={e.image} alt={`تجربة ${e.name}`} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
              </div>
              <h3 className="mt-4 text-xl font-bold">{e.name}</h3>
              <p className="mt-1 leading-7 text-ivory/65">{e.points.join("، ")}.</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {o.models.map((m) => (
            <div key={m.name} className="rounded-2xl border border-ivory/10 p-6">
              <p className="font-bold">
                {m.name} <span className="font-normal text-gold-300">· {m.duration}</span>
              </p>
              <p className="mt-2 leading-7 text-ivory/65">{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
