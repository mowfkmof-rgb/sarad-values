import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "الاختبارات" };

const levels = [
  { name: "يحتاج دعمًا", range: "أقل من 50", note: "فرصة للنمو، ويركّز عليها البرنامج." },
  { name: "متوسط", range: "من 50 إلى 74", note: "بداية جيدة يمكن تقويتها أكثر." },
  { name: "جيد", range: "75 فأكثر", note: "قيمة واضحة نعززها ونبني عليها." },
];

export default function AssessmentsPage() {
  return (
    <>
      <PageHero
        title="الاختبارات"
        subtitle="أداتان بسيطتان: اختبار تشخيصي يقترح البرنامج الأنسب، ومقياس قيم يقيس التقدّم من البداية إلى النهاية."
      />

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2">
        <div className="card">
          <p className="text-sm font-bold text-gold-700">قبل التسجيل</p>
          <h2 className="mt-1 text-2xl font-bold text-navy-900">الاختبار التشخيصي</h2>
          <p className="mt-3 leading-8 text-ink/80">
            15 عبارة قصيرة، 5 لكل برنامج. في النهاية نقترح عليك البرنامج الأنسب (وعي، تمكين، اتزان) مع شرح قصير،
            ثم تنتقل للتسجيل.
          </p>
          <Link href="/diagnostic" className="btn-gold mt-6">
            ابدأ الاختبار التشخيصي
          </Link>
        </div>
        <div className="card">
          <p className="text-sm font-bold text-gold-700">بعد القبول</p>
          <h2 className="mt-1 text-2xl font-bold text-navy-900">مقياس القيم القبلي والبعدي</h2>
          <p className="mt-3 leading-8 text-ink/80">
            18 عبارة تقيس القيم الثلاث لبرنامج طفلك، في أول البرنامج وآخره بنفس العبارات، ثم نعرض لك التغيّر في
            رسم واضح.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="section-title">من يجيب؟</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="card">
              <h3 className="text-lg font-bold text-navy-900">من 8 إلى 11 سنة</h3>
              <p className="mt-2 text-ink/80">يجيب ولي الأمر عن طفله: «يحرص طفلي على…»</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-bold text-navy-900">من 12 إلى 16 سنة</h3>
              <p className="mt-2 text-ink/80">يجيب الطفل بنفسه بلغة بسيطة: «أحرص على…»</p>
            </div>
          </div>
          <p className="mt-4 text-ink/70">
            يختار الموقع النسخة تلقائيًا من تاريخ الميلاد، ولا يبدأ أي اختبار قبل موافقة ولي الأمر.
          </p>

          <h2 className="section-title mt-12">كيف تُعرض النتائج؟</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {levels.map((l) => (
              <li key={l.name} className="card">
                <h3 className="text-lg font-bold text-navy-900">{l.name}</h3>
                <p className="text-sm text-gold-700">{l.range} من 100</p>
                <p className="mt-2 text-ink/75">{l.note}</p>
              </li>
            ))}
          </ul>

          <div className="mt-12 rounded-2xl border-2 border-gold-500/40 bg-gold-300/15 p-6">
            <h2 className="font-bold text-navy-900">تنبيه مهم</h2>
            <p className="mt-2 leading-8 text-ink/80">
              اختبارات سُراد أدوات تربوية للتعرف على القيم ومتابعة نموها، وليست أدوات تشخيص نفسي أو طبي. إذا كان
              لديك قلق على صحة طفلك النفسية فاستشر مختصًا مرخّصًا. تمر العبارات بمراجعة خبراء وتجربة أولية وفحص
              ثبات قبل اعتمادها النهائي.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
