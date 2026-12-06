import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDay, programName } from "@/lib/format";
import type { ValueScaleScores } from "@/lib/valueScale";
import { ResultsView } from "@/components/ResultsView";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "نتائج مقياس القيم" };
export const dynamic = "force-dynamic";

export default async function ResultsPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ done?: string }> }) {
  const user = await requireUser(["PARENT"]);
  const { id } = await params;
  const sp = await searchParams;
  const app = await db.application.findFirst({
    where: { id, child: { parentId: user.id } },
    include: { child: true, assessments: true },
  });
  if (!app) notFound();
  const pre = app.assessments.find((a) => a.kind === "PRE");
  const post = app.assessments.find((a) => a.kind === "POST");

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 md:py-14">
      <Link href="/account" className="text-sm font-bold text-ink/60">
        → العودة لحسابي
      </Link>
      {sp.done ? (
        <p className="mt-6 rounded-2xl bg-green-50 p-4 text-green-900">
          {sp.done === "POST" ? "تم حفظ الاختبار البعدي ✓ هذه رحلة النمو كاملة." : "تم حفظ الاختبار القبلي ✓ نقطة البداية جاهزة، ونقارن بها في نهاية البرنامج."}
        </p>
      ) : null}
      <h1 className="mt-6 text-3xl font-bold text-navy-900">
        رحلة {app.child.firstName} في برنامج {programName(app.programSlug)}
      </h1>
      <p className="mt-2 text-ink/70">
        {pre ? `القبلي: ${fmtDay(pre.completedAt)}` : "لم يُجرَ الاختبار القبلي بعد"}
        {post ? ` · البعدي: ${fmtDay(post.completedAt)}` : ""}
      </p>
      {pre ? (
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={`/reports/${app.id}`} className="btn-gold px-5 py-2">
            تقرير ولي الأمر (PDF)
          </Link>
          {post && app.status === "PAID" ? (
            <Link href={`/certificates/${app.id}`} className="btn-navy px-5 py-2">
              🎓 الشهادة
            </Link>
          ) : null}
        </div>
      ) : null}
      <div className="mt-6">
        {pre ? (
          <ResultsView
            thresholds={(await getSettings()).thresholds}
            pre={pre.scores as ValueScaleScores}
            post={(post?.scores as ValueScaleScores) ?? null}
            versionLabel={pre.version === "SELF" ? "أجاب الطفل بنفسه (نسخة 12 إلى 16 سنة)." : "أجاب ولي الأمر (نسخة 8 إلى 11 سنة)."}
          />
        ) : (
          <Link href={`/account/assess/${app.id}`} className="btn-gold">
            ابدأ الاختبار القبلي
          </Link>
        )}
      </div>
    </section>
  );
}
