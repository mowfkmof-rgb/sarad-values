import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { programs } from "@/content/programs";
import { fmtDay } from "@/lib/format";
import { reportLevelText } from "@/lib/reportText";
import { loadForReport } from "@/lib/reportAccess";
import { levelFor, levelLabel } from "@/lib/scoring";
import { getSettings } from "@/lib/settings";
import type { ValueScaleScores } from "@/lib/valueScale";
import { PrintButton } from "@/components/PrintButton";
import { ResultsView } from "@/components/ResultsView";

export const metadata: Metadata = { title: "تقرير ولي الأمر", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function ReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { app } = await loadForReport(id);
  const program = programs.find((p) => p.slug === app.programSlug);
  const pre = app.assessments.find((a) => a.kind === "PRE");
  const post = app.assessments.find((a) => a.kind === "POST");
  if (!program || !pre) notFound();
  const { thresholds } = await getSettings();
  const latest = (post ?? pre).scores as ValueScaleScores;
  const female = app.child.gender === "FEMALE";

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 print:max-w-none print:p-0">
      <style>{`@page { size: A4; margin: 12mm }`}</style>
      <div className="mb-4 flex justify-end print:hidden">
        <PrintButton />
      </div>
      <header className="flex items-center justify-between gap-4 rounded-3xl bg-navy-900 p-6 text-ivory print:[print-color-adjust:exact]">
        <div>
          <p className="text-gold-300">تقرير ولي الأمر</p>
          <h1 className="text-3xl font-bold">
            {app.child.firstName} · برنامج <span className="gold-text">{program.name}</span>
          </h1>
          <p className="mt-1 text-sm text-ivory/80">
            القبلي: {fmtDay(pre.completedAt)}
            {post ? ` · البعدي: ${fmtDay(post.completedAt)}` : " · البعدي: لم يُجرَ بعد"}
          </p>
        </div>
        <Image src="/images/sarad-logo-tent.png" alt="سُراد" width={600} height={559} className="h-20 w-auto" />
      </header>

      <p className="mt-6 leading-8 text-ink/85">
        شكرًا لثقتكم بسُراد. يلخّص هذا التقرير رحلة {app.child.firstName} مع قيم برنامج {program.name} «{program.motto}»، بمقارنة
        إجابات مقياس القيم {post ? "قبل البرنامج وبعده" : "قبل البرنامج"}.
      </p>

      <div className="mt-6">
        <ResultsView
          thresholds={thresholds}
          pre={pre.scores as ValueScaleScores}
          post={(post?.scores as ValueScaleScores) ?? null}
          versionLabel={pre.version === "SELF" ? `أجاب${female ? "ت" : ""} ${app.child.firstName} بنفس${female ? "ها" : "ه"}.` : "أجاب ولي الأمر."}
        />
      </div>

      <div className="card mt-6 print:break-inside-avoid">
        <h2 className="text-xl font-bold text-navy-900">ماذا تعني النتائج؟</h2>
        <ul className="mt-4 space-y-4">
          {latest.values.map((v) => {
            const desc = program.values.find((x) => x.name === v.value)?.description;
            const level = levelFor(v.score, thresholds);
            return (
              <li key={v.value}>
                <p className="font-bold text-navy-900">
                  {v.value}: {levelLabel[level]}
                </p>
                {desc ? <p className="text-sm text-ink/70">{desc}</p> : null}
                <p className="mt-1 text-ink/85">{reportLevelText[level]}</p>
              </li>
            );
          })}
        </ul>
      </div>

      {app.reportNote ? (
        <div className="card mt-6 border-s-4 border-s-gold-500 print:break-inside-avoid">
          <h2 className="text-xl font-bold text-navy-900">كلمة المدرب</h2>
          <p className="mt-2 whitespace-pre-line leading-8 text-ink/85">{app.reportNote}</p>
        </div>
      ) : null}

      <p className="mt-6 text-xs leading-6 text-ink/60">
        هذا التقرير تربوي لمتابعة نمو القيم، وليس تشخيصًا نفسيًا أو طبيًا. إذا كان لديكم قلق على صحة طفلكم النفسية فاستشيروا مختصًا مرخّصًا.
      </p>
    </section>
  );
}
