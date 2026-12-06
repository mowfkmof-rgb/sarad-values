import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "تواصل معنا" };

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const siteSettings = (await getSettings()).contact;
  const items = [
    siteSettings.whatsapp && {
      label: "واتساب",
      value: siteSettings.whatsapp,
      href: `https://wa.me/${siteSettings.whatsapp}`,
    },
    siteSettings.phone && { label: "الهاتف", value: siteSettings.phone, href: `tel:${siteSettings.phone}` },
    siteSettings.email && { label: "البريد", value: siteSettings.email, href: `mailto:${siteSettings.email}` },
    siteSettings.instagram && {
      label: "إنستغرام",
      value: `@${siteSettings.instagram}`,
      href: `https://instagram.com/${siteSettings.instagram}`,
    },
  ].filter(Boolean) as { label: string; value: string; href: string }[];

  return (
    <>
      <PageHero title="تواصل معنا" subtitle="فريق سُراد سعيد بالإجابة عن أسئلتك." />
      <section className="mx-auto max-w-3xl px-4 py-16">
        <div className="card">
          <p className="text-ink/80">
            <span className="font-bold text-navy-900">المدينة:</span> {siteSettings.city}
          </p>
          {items.length ? (
            <ul className="mt-4 space-y-3">
              {items.map((i) => (
                <li key={i.label}>
                  <span className="font-bold text-navy-900">{i.label}: </span>
                  <a href={i.href} className="text-gold-700 underline" dir="ltr">
                    {i.value}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 rounded-xl bg-ivory-200/60 p-4 text-ink/70">
              بيانات التواصل (واتساب، هاتف، بريد) ستُضاف قريبًا.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
