import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { services } from "@/content/sarad";

export const metadata: Metadata = { title: "خدماتنا" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="خدماتنا"
        subtitle="ثلاثة مسارات مختلفة… ورؤية واحدة لصناعة الحدث وترك الأثر. ومعها استوديو الذات لبرنامج القيم."
        image="/images/sarad/fest.jpg"
      />
      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16">
        {services.map((s, i) => (
          <article key={s.slug} className="grid overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-5">
            <div className={`relative h-56 md:col-span-2 md:h-auto ${i % 2 ? "md:order-last" : ""}`}>
              <Image src={s.image} alt="" fill className="object-cover" sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
            <div className="p-8 md:col-span-3">
              <p className="text-xs font-bold tracking-widest text-ink/45" dir="ltr">{s.nameEn}</p>
              <h2 className="mt-1 text-3xl font-bold text-navy-900">
                <span aria-hidden>{s.icon}</span> {s.name}
              </h2>
              <p className="mt-3 leading-8 text-ink/80">{s.summary}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {s.areas.map((a) => (
                  <li key={a.title} className="flex gap-2 text-sm text-ink/75">
                    <span className="text-gold-700">◆</span> {a.title}
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-xl bg-ivory px-4 py-3 text-sm text-ink/75">
                <span className="font-bold text-navy-900">متى تختاره؟ </span>
                {s.whenToChoose}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/services/${s.slug}`} className="btn-navy">التفاصيل</Link>
                <Link href={`/quote?service=${s.slug}`} className="btn-gold">اطلب عرضًا</Link>
              </div>
            </div>
          </article>
        ))}

        <article className="grid overflow-hidden rounded-3xl bg-navy-900 text-ivory shadow-sm md:grid-cols-5">
          <div className="relative h-56 md:col-span-2 md:h-auto">
            <Image src="/images/kids-activity.jpg" alt="" fill className="object-cover" sizes="(min-width: 768px) 40vw, 100vw" />
          </div>
          <div className="p-8 md:col-span-3">
            <p className="text-xs font-bold tracking-widest text-ivory/50" dir="ltr">SELF STUDIO</p>
            <h2 className="mt-1 text-3xl font-bold">
              <span aria-hidden>🌱</span> <span className="gold-text">استوديو الذات</span>
            </h2>
            <p className="mt-3 leading-8 text-ivory/80">
              برنامج القيم للأسر: للأعمار من 8 إلى 16 سنة في جدة، بثلاثة برامج (وعي، تمكين، اتزان). يبدأ باختبار تشخيصي مجاني،
              ثم تسجيل ومقابلة، ثم دفع إلكتروني بعد القبول، مع مقياس قبلي وبعدي وتقرير وشهادة.
            </p>
            <p className="mt-2 text-sm text-ivory/60">بالشراكة مع معهد الشبل الإبداعي للتدريب.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/studio" className="btn-gold">ادخل استوديو الذات</Link>
              <Link href="/diagnostic" className="btn-outline">الاختبار التشخيصي المجاني</Link>
            </div>
          </div>
        </article>
      </section>
    </>
  );
}
