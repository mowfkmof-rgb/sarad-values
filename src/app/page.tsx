import Image from "next/image";
import Link from "next/link";
import { outsideTheField, services } from "@/content/sarad";

export default function HomePage() {
  const cards = [
    ...services.map((s) => ({ href: `/services/${s.slug}`, name: s.name, text: s.short, image: s.image })),
    { href: "/studio", name: "استوديو الذات", text: "برنامج القيم للأعمار من 8 إلى 16 سنة.", image: "/images/sarad/code.jpg" },
  ];

  return (
    <div className="bg-navy-950 text-ivory">
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <h1 className="text-5xl font-bold leading-[1.2] md:text-6xl">
            نصنع الحدث…
            <br />
            <span className="text-gold-300">ونترك الأثر</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-ivory/70">
            فعاليات وتجارب شبابية تجمع المتعة والتحدي والتعلّم، في جدة.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/quote" className="btn-gold">اطلب عرضًا</Link>
            <Link href="/services" className="btn-outline">خدماتنا</Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
          <Image src="/images/sarad/show.jpg" alt="لاعبون في تجربة «استوديو سُراد» للمسابقات" fill priority className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </section>

      {/* Services */}
      <section className="bg-navy-900 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold md:text-4xl">خدماتنا</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => (
              <Link key={c.href} href={c.href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src={c.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, 50vw" />
                </div>
                <h3 className="mt-4 text-xl font-bold group-hover:text-gold-300">{c.name}</h3>
                <p className="mt-1 leading-7 text-ivory/60">{c.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Outside the field */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/sarad/live.jpg" alt="لاعب في تجربة «تحت الأضواء» الإعلامية" fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div>
            <p className="text-sm text-gold-300">برنامجنا الأول</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">«خارج الملعب»</h2>
            <p className="mt-4 leading-8 text-ivory/70">يوم مختلف عن التدريب لأكاديميات الرياضة، للأعمار من 6 إلى 18 سنة.</p>
            <ul className="mt-6 space-y-2 text-ivory/85">
              {outsideTheField.experiences.map((e) => (
                <li key={e.key}>
                  <span className="text-gold-500">·</span> {e.name}
                </li>
              ))}
            </ul>
            <Link href="/services/experience#outside-the-field" className="mt-8 inline-block font-bold text-gold-300 hover:underline">
              التفاصيل ←
            </Link>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="border-t border-ivory/10 px-6 py-20 text-center md:py-24">
        <h2 className="text-3xl font-bold">عندك مناسبة؟</h2>
        <p className="mt-3 text-ivory/65">أخبرنا عنها، ونرسل لك عرضًا مناسبًا.</p>
        <Link href="/quote" className="btn-gold mt-8 inline-flex">اطلب عرضًا</Link>
      </section>
    </div>
  );
}
