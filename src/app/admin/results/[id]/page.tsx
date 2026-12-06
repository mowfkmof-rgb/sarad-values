import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { fmtDay, programName } from "@/lib/format";
import type { ValueScaleScores } from "@/lib/valueScale";
import { ResultsView } from "@/components/ResultsView";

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
            pre={pre.scores as ValueScaleScores}
            post={(post?.scores as ValueScaleScores) ?? null}
            versionLabel={pre.version === "SELF" ? "نسخة الطفل (12 إلى 16)." : "نسخة ولي الأمر (8 إلى 11)."}
          />
        ) : (
          <p className="card">لم يُجرَ الاختبار القبلي بعد.</p>
        )}
      </div>
    </div>
  );
}
