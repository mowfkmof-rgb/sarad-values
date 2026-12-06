import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { fmtDay, programName } from "@/lib/format";
import type { ValueScaleScores } from "@/lib/valueScale";
import { ResultsView } from "@/components/ResultsView";
import { saveReportNoteAction } from "@/app/actions/assessments";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function AdminResultDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const app = await db.application.findUnique({ where: { id }, include: { child: { include: { parent: true } }, assessments: true } });
  if (!app) notFound();
  const pre = app.assessments.find((a) => a.kind === "PRE");
  const post = app.assessments.find((a) => a.kind === "POST");
  return (
    <div className="max-w-3xl">
      <Link href="/admin/results" className="text-sm font-bold text-ink/60">
        → كل النتائج
      </Link>
      <h1 className="section-title mt-4">
        {app.child.firstName} · برنامج {programName(app.programSlug)}
      </h1>
      <p className="mt-2 text-ink/70">
        ولي الأمر: {app.child.parent.name} · {pre ? `القبلي ${fmtDay(pre.completedAt)} (عمر ${pre.ageAtTest})` : "لا يوجد قبلي"}
        {post ? ` · البعدي ${fmtDay(post.completedAt)}` : ""}
      </p>
      <div className="mt-6">
        {pre ? (
          <ResultsView
            thresholds={(await getSettings()).thresholds}
            pre={pre.scores as ValueScaleScores}
            post={(post?.scores as ValueScaleScores) ?? null}
            versionLabel={pre.version === "SELF" ? "نسخة الطفل (12 إلى 16)." : "نسخة ولي الأمر (8 إلى 11)."}
          />
        ) : (
          <p className="card">لم يُجرَ الاختبار القبلي بعد.</p>
        )}
      </div>
      {pre ? (
        <div className="card mt-6">
          <h2 className="text-xl font-bold text-navy-900">كلمة المدرب في تقرير ولي الأمر</h2>
          <SettingsForm action={saveReportNoteAction} label="حفظ الكلمة">
            <input type="hidden" name="applicationId" value={app.id} />
            <textarea name="reportNote" defaultValue={app.reportNote ?? ""} rows={4} className="mt-3 block w-full rounded-xl border border-ivory-200 bg-ivory p-3" placeholder="ملاحظات إيجابية عن تقدّم الطفل ونصائح للأسرة" />
          </SettingsForm>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={`/reports/${app.id}`} className="btn-gold px-5 py-2">تقرير ولي الأمر (PDF)</a>
            {post && app.status === "PAID" ? <a href={`/certificates/${app.id}`} className="btn-navy px-5 py-2">الشهادة (PDF)</a> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
