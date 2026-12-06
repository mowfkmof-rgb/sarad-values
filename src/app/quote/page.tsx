import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";
import { quoteServices } from "@/content/sarad";

export const metadata: Metadata = {
  title: "اطلب عرضًا",
  description: "اطلب عرضًا من سُراد لفعالية أو تجربة أو مسابقة أو مهرجان لجهتك.",
};

export default async function QuotePage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  const initial = quoteServices.some((s) => s.value === service) ? service : undefined;
  return (
    <>
      <PageHero
        title="اطلب عرضًا"
        subtitle="حدّثنا عن جهتك ومناسبتك في دقيقتين، ويتواصل معك فريق سُراد بعرض مصمم لك."
        image="/images/sarad/registration.jpg"
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <QuoteForm initialService={initial} />
        </div>
        <aside className="space-y-4">
          <div className="rounded-3xl bg-navy-900 p-6 text-ivory">
            <h2 className="text-xl font-bold text-gold-300">ماذا يحدث بعد الإرسال؟</h2>
            <ol className="mt-4 space-y-3 text-sm leading-7">
              <li><span className="font-bold text-gold-300">1.</span> يصل طلبك لفريق سُراد مباشرة.</li>
              <li><span className="font-bold text-gold-300">2.</span> نتواصل معك لفهم المناسبة والجمهور والمكان.</li>
              <li><span className="font-bold text-gold-300">3.</span> نرسل لك عرضًا يناسب جهتك وميزانيتك.</li>
            </ol>
          </div>
          <div className="card text-sm leading-7 text-ink/75">
            <p className="font-bold text-navy-900">أولياء الأمور؟</p>
            <p>
              لتسجيل طفلك في برنامج القيم، ادخل{" "}
              <a href="/studio" className="font-bold text-gold-700 underline">استوديو الذات</a>
              {" "}وابدأ بالاختبار التشخيصي المجاني.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
