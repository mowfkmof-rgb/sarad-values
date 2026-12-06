import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProgramCard } from "@/components/ProgramCard";
import { programs } from "@/content/programs";

export const metadata: Metadata = { title: "البرامج" };

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        title="البرامج الثلاثة"
        subtitle="وعي، تمكين، اتزان. لكل برنامج ثلاث قيم، ولكل قيمة ثلاث محطات: افهم، رسّخ، انطلق."
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {programs.map((p) => (
            <ProgramCard key={p.slug} program={p} />
          ))}
        </div>
        <div className="mt-12 rounded-3xl bg-navy-900 p-8 text-center text-ivory">
          <h2 className="text-2xl font-bold">محتار أي برنامج يناسب طفلك؟</h2>
          <p className="mt-2 text-ivory/80">أجب عن 15 عبارة قصيرة، ونقترح عليك البرنامج الأنسب مع السبب.</p>
          <Link href="/diagnostic" className="btn-gold mt-6">
            ابدأ الاختبار التشخيصي
          </Link>
        </div>
      </section>
    </>
  );
}
