import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { DiagnosticQuiz } from "@/components/DiagnosticQuiz";

export const metadata: Metadata = { title: "الاختبار التشخيصي" };

export default function DiagnosticPage() {
  return (
    <>
      <PageHero
        title="اكتشف البرنامج الأنسب لطفلك"
        subtitle="3 دقائق و15 عبارة، ثم نقترح عليك البرنامج الأنسب مع السبب."
      />
      <section className="px-4 py-12 md:py-16">
        <DiagnosticQuiz />
      </section>
    </>
  );
}
