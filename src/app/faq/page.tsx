import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/content/programs";

export const metadata: Metadata = { title: "الأسئلة الشائعة" };

export default function FaqPage() {
  return (
    <>
      <PageHero title="الأسئلة الشائعة" subtitle="كل ما يسأل عنه الأهالي قبل التسجيل، في مكان واحد." />
      <section className="mx-auto max-w-3xl px-4 py-16">
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card group">
              <summary className="cursor-pointer list-none text-lg font-bold text-navy-900">
                <span className="ml-2 text-gold-500 group-open:hidden">+</span>
                <span className="ml-2 hidden text-gold-500 group-open:inline">−</span>
                {f.q}
              </summary>
              <p className="mt-3 leading-8 text-ink/80">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-center text-ink/70">
          لم تجد إجابتك؟{" "}
          <Link href="/contact" className="font-bold text-gold-700 underline">
            تواصل معنا
          </Link>
        </p>
      </section>
    </>
  );
}
