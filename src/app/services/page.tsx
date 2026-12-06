import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { services } from "@/content/sarad";

export const metadata: Metadata = { title: "خدماتنا" };

export default function ServicesPage() {
  const cards = [
    ...services.map((s) => ({ href: `/services/${s.slug}`, name: s.name, text: s.short, image: s.image })),
    { href: "/studio", name: "استوديو الذات", text: "برنامج القيم للأعمار من 8 إلى 16 سنة في جدة.", image: "/images/sarad/code.jpg" },
  ];
  return (
    <>
      <PageHero title="خدماتنا" />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:grid-cols-2">
        {cards.map((c) => (
          <Link key={c.href} href={c.href} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <Image src={c.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(min-width: 640px) 50vw, 100vw" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-navy-900 group-hover:text-gold-700">{c.name}</h2>
            <p className="mt-2 leading-7 text-ink/65">{c.text}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
