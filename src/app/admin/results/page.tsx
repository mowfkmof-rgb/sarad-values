import Link from "next/link";
import { openPostForProgramAction, openPostTestAction } from "@/app/actions/assessments";
import { db } from "@/lib/db";
import { programName } from "@/lib/format";
import { changeFor, changeLabelText, PROGRAM_ORDER } from "@/lib/scoring";
import type { ValueScaleScores } from "@/lib/valueScale";

export const dynamic = "force-dynamic";

export default async function AdminResults() {
  const apps = await db.application.findMany({
    where: { status: { in: ["PAID", "CANCELLED"] } },
    orderBy: [{ programSlug: "asc" }, { createdAt: "asc" }],
    include: { child: { include: { parent: true } }, assessments: true },
  });
  const total = (s: unknown) => (s as ValueScaleScores).total;

  return (
    <div>
      <h1 className="section-title">نتائج مقياس القيم</h1>
      <p className="mt-2 text-ink/70">يظهر هنا كل طفل مسجّل ومدفوع. افتح الاختبار البعدي في نهاية البرنامج، لكل طفل أو للبرنامج كاملًا.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {PROGRAM_ORDER.map((p) => (
          <form key={p} action={openPostForProgramAction}>
            <input type="hidden" name="program" value={p} />
            <button className="rounded-full bg-white px-4 py-2 text-sm font-bold text-navy-900 shadow-sm hover:bg-gold-300/40">
              افتح البعدي لكل أطفال {programName(p)}
            </button>
          </form>
        ))}
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse rounded-2xl bg-white text-sm shadow-sm">
          <thead>
            <tr className="bg-navy-900 text-ivory">
              <th className="p-3 text-right">الطفل</th>
              <th className="p-3 text-right">البرنامج</th>
              <th className="p-3 text-right">النسخة</th>
              <th className="p-3 text-right">القبلي</th>
              <th className="p-3 text-right">البعدي</th>
              <th className="p-3 text-right">التغيّر</th>
              <th className="p-3 text-right">إجراء</th>
            </tr>
          </thead>
          <tbody>
            {apps.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-6 text-center text-ink/60">
                  لا يوجد أطفال مسجّلون ومدفوعون بعد.
                </td>
              </tr>
            ) : null}
            {apps.map((a) => {
              const pre = a.assessments.find((x) => x.kind === "PRE");
              const post = a.assessments.find((x) => x.kind === "POST");
              const ch = pre && post ? changeFor(total(pre.scores), total(post.scores)) : null;
              return (
                <tr key={a.id} className="border-t border-ivory-200">
                  <td className="p-3">
                    <b>{a.child.firstName}</b>
                    <span className="block text-xs text-ink/60">{a.child.parent.name}</span>
                    {a.status === "CANCELLED" ? <span className="text-xs text-red-800">ملغى</span> : null}
                  </td>
                  <td className="p-3">{programName(a.programSlug)}</td>
                  <td className="p-3">{pre ? (pre.version === "SELF" ? "الطفل" : "ولي الأمر") : "—"}</td>
                  <td className="p-3 tabular-nums">{pre ? total(pre.scores) : "لم يُجرَ"}</td>
                  <td className="p-3 tabular-nums">{post ? total(post.scores) : a.postOpenedAt ? "مفتوح، بانتظار الإجابة" : "مغلق"}</td>
                  <td className="p-3">{ch ? `${ch.delta > 0 ? "+" : ""}${ch.delta} · ${changeLabelText[ch.label]}` : "—"}</td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-2">
                      {pre ? (
                        <Link href={`/admin/results/${a.id}`} className="font-bold text-gold-700 underline">
                          التفاصيل
                        </Link>
                      ) : null}
                      {pre && !post && !a.postOpenedAt && a.status === "PAID" ? (
                        <form action={openPostTestAction}>
                          <input type="hidden" name="applicationId" value={a.id} />
                          <button className="font-bold text-navy-900 underline">افتح البعدي</button>
                        </form>
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
