import { changeLabelText, levelLabel, type Level } from "@/lib/scoring";
import { compare, type ValueScaleScores } from "@/lib/valueScale";

// Two series, validated with the dataviz palette checker on white: blue = before, gold = after.
const PRE = "#3a6ea5";
const POST = "#c48a1c";

const levelTone: Record<Level, string> = {
  needs_support: "bg-ivory-200 text-ink",
  average: "bg-blue-50 text-blue-900",
  good: "bg-green-50 text-green-900",
};

function Bar({ score, color, label }: { score: number | null; color: string; label: string }) {
  if (score === null) return <div className="h-6 text-xs leading-6 text-ink/45">{label}: لم يُجرَ بعد</div>;
  return (
    <div className="group flex items-center gap-2" title={`${label}: ${score} من 100`}>
      <div className="h-5 flex-1 overflow-hidden rounded-full bg-ivory-200/60">
        <div className="h-full rounded-e-[4px]" style={{ width: `${Math.max(score, 1)}%`, background: color }} />
      </div>
      <span className="w-12 text-end text-sm font-bold tabular-nums text-ink">{score}</span>
    </div>
  );
}

type T = { needsSupportBelow: number; goodFrom: number };

export function ResultsView({
  pre,
  post,
  versionLabel,
  thresholds,
}: {
  pre: ValueScaleScores | null;
  post: ValueScaleScores | null;
  versionLabel?: string;
  thresholds: T;
}) {
  const { rows, total } = compare(pre, post, thresholds);
  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-navy-900">القيم الثلاث (من 100)</h2>
          <div className="flex gap-4 text-sm text-ink/80" aria-label="مفتاح الرسم">
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: PRE }} /> قبل البرنامج
            </span>
            <span className="flex items-center gap-2">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: POST }} /> بعد البرنامج
            </span>
          </div>
        </div>
        <ul className="mt-6 space-y-6">
          {[...rows, total].map((r) => (
            <li key={r.value} className={r === total ? "border-t border-ivory-200 pt-5" : ""}>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-lg font-bold text-navy-900">{r.value}</span>
                {r.change ? (
                  <span className="text-sm font-bold text-ink">
                    {changeLabelText[r.change.label]} ({r.change.delta > 0 ? "+" : ""}
                    {r.change.delta})
                  </span>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <Bar score={r.pre} color={PRE} label="قبل" />
                <Bar score={r.post} color={POST} label="بعد" />
              </div>
            </li>
          ))}
        </ul>
        {versionLabel ? <p className="mt-5 text-xs text-ink/55">{versionLabel}</p> : null}
      </div>

      <div className="card overflow-x-auto">
        <h2 className="text-lg font-bold text-navy-900">الجدول</h2>
        <table className="mt-3 w-full min-w-[480px] text-sm">
          <thead>
            <tr className="border-b border-ivory-200 text-ink/70">
              <th className="p-2 text-right">القيمة</th>
              <th className="p-2 text-right">قبل</th>
              <th className="p-2 text-right">بعد</th>
              <th className="p-2 text-right">التغيّر</th>
            </tr>
          </thead>
          <tbody>
            {[...rows, total].map((r) => (
              <tr key={r.value} className="border-b border-ivory-200/60">
                <td className="p-2 font-bold">{r.value}</td>
                <td className="p-2">
                  {r.pre ?? "—"}{" "}
                  {r.preLevel ? <span className={`ms-1 rounded-full px-2 py-0.5 text-xs ${levelTone[r.preLevel]}`}>{levelLabel[r.preLevel]}</span> : null}
                </td>
                <td className="p-2">
                  {r.post ?? "—"}{" "}
                  {r.postLevel ? <span className={`ms-1 rounded-full px-2 py-0.5 text-xs ${levelTone[r.postLevel]}`}>{levelLabel[r.postLevel]}</span> : null}
                </td>
                <td className="p-2">{r.change ? `${r.change.delta > 0 ? "+" : ""}${r.change.delta} · ${changeLabelText[r.change.label]}` : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-xs leading-6 text-ink/60">
          المستويات: أقل من {thresholds.needsSupportBelow} يحتاج دعمًا، من {thresholds.needsSupportBelow} إلى أقل من {thresholds.goodFrom} متوسط، من {thresholds.goodFrom} فأعلى جيد. هذه نتائج أداة تربوية لمتابعة نمو القيم، وليست
          تشخيصًا نفسيًا أو طبيًا، ولم تُقنَّن إحصائيًا بعد.
        </p>
      </div>
    </div>
  );
}
