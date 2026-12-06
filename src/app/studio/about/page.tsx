import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { outcomes, programNumbers, stages } from "@/content/programs";

export const metadata: Metadata = { title: "عن استوديو الذات" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="عن برنامج القيم"
        subtitle="نغرس القيم ونقوّيها عبر تطبيقات نظرية وتفاعلية، حتى تصبح سلوكًا يعيشه الطفل في بيته ومدرسته ومجتمعه."
        image="/images/kids-activity.jpg"
      />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="section-title">لماذا برنامج القيم؟</h2>
          <p className="mt-4 leading-8 text-ink/80">
            القيمة لا تُحفظ… بل تُعاش. لذلك صممنا برنامجًا حضوريًا في جدة للأعمار من 8 إلى 16 سنة، يمر فيه الطفل
            بكل قيمة على ثلاث محطات: يفهمها، ثم يرسّخها باللعب، ثم ينطلق بها في مشروع حقيقي لنفسه وأسرته ومجتمعه.
          </p>
          <p className="mt-4 leading-8 text-ink/80">
            القبول في البرنامج يتطلب اجتياز مقابلة شخصية قصيرة، لنضمن أن كل طفل في المكان الذي يناسبه.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
          <Image src="/images/team-planning.jpg" alt="فريق سُراد يخطط لأحد البرامج" fill className="object-cover" />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title">محطات كل قيمة</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {stages.map((s, i) => (
              <li key={s.name} className="card">
                <span className="text-sm font-bold text-gold-700">المحطة {i + 1}</span>
                <h3 className="mt-1 text-2xl font-bold text-navy-900">{s.name}</h3>
                <p className="text-sm text-ink/60">{s.kind}</p>
                <p className="mt-3 leading-7 text-ink/80">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="section-title">في كل برنامج</h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {programNumbers.map((n) => (
            <li key={n.label} className="card text-center">
              <p className="text-4xl font-bold text-gold-700">{n.value}</p>
              <p className="mt-2 text-sm text-ink/75">{n.label}</p>
            </li>
          ))}
        </ul>

        <h2 className="section-title mt-16">المخرجات</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {outcomes.map((o) => (
            <li key={o.title} className="card">
              <h3 className="text-lg font-bold text-navy-900">{o.title}</h3>
              <p className="mt-2 text-ink/75">{o.description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Link href="/programs" className="btn-navy">
            تعرّف على البرامج الثلاثة
          </Link>
        </div>
      </section>
    </>
  );
}
