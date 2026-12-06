import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { DiagnosticQuiz } from "@/components/DiagnosticQuiz";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "الاختبار التشخيصي" };

export const dynamic = "force-dynamic";

export default async function DiagnosticPage() {
  const s = await getSettings();
  return (
    <>
      <PageHero
        title="اكتشف البرنامج الأنسب لطفلك"
        subtitle="3 دقائق و15 عبارة، ثم نقترح عليك البرنامج الأنسب مع السبب."
      />
      <section className="px-4 py-12 md:py-16">
        <DiagnosticQuiz items={s.diagnosticItems} thresholds={s.thresholds} />
      </section>
    </>
  );
}
