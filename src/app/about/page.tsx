import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { sarad, services } from "@/content/sarad";

export const metadata: Metadata = { title: "من نحن" };

export default function AboutPage() {
  return (
    <>
      <PageHero title="من نحن؟" subtitle="نصمم تجارب مختلفة عن المألوف." image="/images/team-planning.jpg" />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <h2 className="section-title">سُراد في سطور</h2>
          <p className="mt-4 text-lg leading-9 text-ink/80">{sarad.intro}</p>
          <ul className="mt-6 space-y-3">
            {sarad.points.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm">
                <span className="text-gold-700">◆</span> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
          <Image src="/images/team-planning.jpg" alt="فريق سُراد يخطط لإحدى الفعاليات" fill className="object-cover" />
        </div>
      </section>

      <section className="bg-navy-900 py-16 text-ivory">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-5">
          <div className="md:col-span-2">
            <Image src="/images/sarad-logo-tent.png" alt="شعار سُراد" width={600} height={559} className="mx-auto h-48 w-auto" />
          </div>
          <div className="md:col-span-3">
            <p className="text-sm font-bold text-gold-300">قصة الاسم</p>
            <h2 className="mt-2 text-3xl font-bold">ما معنى «سُراد»؟</h2>
            <p className="mt-2 text-ivory/70">اسم يحمل معنى الاجتماع وصناعة التجربة.</p>
            <p className="mt-4 leading-8 text-ivory/85">{sarad.nameStory}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {sarad.nameStoryPoints.map((p) => (
                <li key={p} className="rounded-full border border-gold-500/40 px-3 py-1 text-sm text-gold-300">{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="section-title text-center">الرؤية والرسالة والقيم</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="card">
            <p className="text-sm font-bold text-gold-700">رؤيتنا</p>
            <p className="mt-2 text-lg leading-8 text-navy-900">{sarad.vision}</p>
          </div>
          <div className="card">
            <p className="text-sm font-bold text-gold-700">رسالتنا</p>
            <p className="mt-2 text-lg leading-8 text-navy-900">{sarad.mission}</p>
          </div>
          <div className="card">
            <p className="text-sm font-bold text-gold-700">قيمنا</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {sarad.values.map((v) => (
                <li key={v} className="rounded-full bg-navy-900 px-3 py-1 text-sm text-gold-300">{v}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 text-center text-lg text-ink/70">«{sarad.valuesLine}»</p>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title">من المؤسسة إلى التجربة</h2>
          <p className="mt-3 max-w-3xl leading-8 text-ink/75">
            المؤسسة هي المظلة، وتحتها مسارات متخصصة، وكل مسار يضم برامج، وكل برنامج يتكوّن من تجارب قابلة للتقديم.
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-4">
            {[
              { k: "المؤسسة", t: "سُراد | SARAD EVENTS", d: "العلامة الرئيسية التي تضم جميع الخدمات والفعاليات" },
              { k: "المسارات", t: services.map((s) => s.name).join(" · "), d: "مسارات متخصصة، لكل منها طابعه" },
              { k: "البرامج", t: "خارج الملعب · استوديو الذات", d: "برامج موجهة لفئات محددة" },
              { k: "التجارب", t: "استوديو سُراد · شفرة سُراد · تحت الأضواء", d: "تجارب تُقدَّم مجتمعة أو مستقلة" },
            ].map((x, i) => (
              <li key={x.k} className="card">
                <span className="text-sm font-bold text-gold-700">0{i + 1} · {x.k}</span>
                <p className="mt-2 font-bold text-navy-900">{x.t}</p>
                <p className="mt-2 text-sm text-ink/65">{x.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/services" className="btn-navy">تعرّف على خدماتنا</Link>
            <Link href="/quote" className="btn-gold">اطلب عرضًا</Link>
          </div>
        </div>
      </section>
    </>
  );
}
