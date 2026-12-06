import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "الخصوصية والشروط" };

// Draft policy written against the Saudi Personal Data Protection Law.
// It must be reviewed by a lawyer before the site goes live.
const sections = [
  {
    title: "ما البيانات التي نجمعها؟",
    body: "عن ولي الأمر: الاسم ورقم الجوال والبريد. عن الطفل: الاسم الأول وتاريخ الميلاد والجنس فقط، وإجابات الاختبارات ونتائجها. لا نطلب رقم هوية الطفل ولا صوره.",
  },
  {
    title: "لماذا نجمعها؟",
    body: "لاقتراح البرنامج المناسب، وإدارة التسجيل والمقابلة والدفع، وقياس تقدّم الطفل في القيم، وإصدار الشهادة والتقرير.",
  },
  {
    title: "الموافقة",
    body: "لا يبدأ أي اختبار للطفل قبل موافقة ولي الأمر. ويمكنك سحب موافقتك في أي وقت من حسابك.",
  },
  {
    title: "من يطّلع على البيانات؟",
    body: "ولي الأمر، ومن يحتاجها من فريق سُراد بحسب دوره فقط. لا نبيع البيانات ولا نشاركها لأغراض تسويقية. بيانات الدفع تعالجها بوابة الدفع المرخّصة ولا نحفظ أرقام البطاقات.",
  },
  {
    title: "حقوقك",
    body: "يحق لك الاطلاع على بياناتك وبيانات طفلك، والحصول على نسخة منها، وتصحيحها، وطلب حذفها عندما لا تعود هناك حاجة إليها.",
  },
  {
    title: "مدة الحفظ والحماية",
    body: "نحفظ البيانات طوال مدة البرنامج والمدة التي تحددها سُراد بعده، ثم نحذفها. نستخدم اتصالًا مشفّرًا وصلاحيات محددة وسجلًا للدخول.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="الخصوصية والشروط" subtitle="بيانات طفلك أمانة. هذه طريقتنا في حمايتها." />
      <section className="mx-auto max-w-3xl space-y-6 px-4 py-16">
        {sections.map((s) => (
          <div key={s.title} className="card">
            <h2 className="text-lg font-bold text-navy-900">{s.title}</h2>
            <p className="mt-2 leading-8 text-ink/80">{s.body}</p>
          </div>
        ))}
        <p className="text-sm text-ink/60">نسخة مبدئية، تخضع للمراجعة القانونية قبل الإطلاق.</p>
      </section>
    </>
  );
}
