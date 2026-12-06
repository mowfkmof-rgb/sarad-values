import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { audience } from "@/content/sarad";

export const metadata: Metadata = { title: "لمن نقدّم خدماتنا" };

export default function AudiencePage() {
  return (
    <>
      <PageHero title="لمن نقدّم خدماتنا؟" subtitle={audience.ages} />
      <section className="mx-auto max-w-4xl px-6 py-20">
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {audience.segments.map((s) => (
            <li key={s.title}>
              <h2 className="text-lg font-bold text-navy-900">
                <span aria-hidden>{s.icon}</span> {s.title}
              </h2>
              <p className="mt-1 leading-7 text-ink/65">{s.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-16 text-center">
          <Link href="/quote" className="btn-gold">اطلب عرضًا</Link>
        </div>
      </section>
    </>
  );
}
