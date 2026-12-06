"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { likert, recommendationText, type Item } from "@/content/assessments";
import { programs, type ProgramSlug } from "@/content/programs";
import {
  ageOn,
  diagnose,
  PROGRAM_ORDER,
  versionForAge,
  type Answers,
  type DiagnosticResult,
  type Version,
} from "@/lib/scoring";


const programName = (slug: ProgramSlug) => programs.find((p) => p.slug === slug)!.name;

type Stage = "intro" | "questions" | "result";

type Thresholds = { minAge: number; maxAge: number; selfFromAge: number; tieMargin: number; allLowBelow: number; needsSupportBelow: number; goodFrom: number };

export function DiagnosticQuiz({ items, thresholds }: { items: Record<ProgramSlug, Item[]>; thresholds: Thresholds }) {
  // Mixed order so items from one program are not grouped together.
  const ORDERED = useMemo(() => [0, 1, 2, 3, 4].flatMap((i) => PROGRAM_ORDER.map((p) => items[p][i])), [items]);
  const [stage, setStage] = useState<Stage>("intro");
  const [consent, setConsent] = useState(false);
  const [birthDate, setBirthDate] = useState("");
  const [version, setVersion] = useState<Version>("parent");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [error, setError] = useState("");

  const today = useMemo(() => new Date(), []);

  function start(e: React.FormEvent) {
    e.preventDefault();
    if (!consent) return setError("نحتاج موافقة ولي الأمر قبل البدء.");
    if (!birthDate) return setError("اكتب تاريخ ميلاد الطفل.");
    const [y, m, d] = birthDate.split("-").map(Number);
    const age = ageOn(new Date(y, m - 1, d), today);
    const v = versionForAge(age, thresholds);
    if (!v) return setError(`البرنامج للأعمار من ${thresholds.minAge} إلى ${thresholds.maxAge} سنة. عمر الطفل المدخل ${age} سنة.`);
    setError("");
    setVersion(v);
    setStage("questions");
  }

  function answer(value: number) {
    const item = ORDERED[index];
    const next = { ...answers, [item.id]: value };
    setAnswers(next);
    if (index < ORDERED.length - 1) {
      setIndex(index + 1);
    } else {
      const r = diagnose(items, next, thresholds);
      setResult(r);
      try {
        sessionStorage.setItem(
          "sarad.diagnostic",
          JSON.stringify({ birthDate, version, answers: next, result: r, at: new Date().toISOString() }),
        );
      } catch {
        /* storage may be unavailable; the result still shows */
      }
      setStage("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function restart() {
    setAnswers({});
    setIndex(0);
    setResult(null);
    setStage("intro");
  }

  if (stage === "intro") {
    return (
      <form onSubmit={start} className="card mx-auto max-w-xl space-y-6">
        <div>
          <h2 className="text-xl font-bold text-navy-900">قبل أن نبدأ</h2>
          <p className="mt-2 leading-7 text-ink/75">
            15 عبارة قصيرة، تأخذ حوالي 3 دقائق. من 8 إلى 11 سنة يجيب ولي الأمر عن طفله، ومن 12 إلى 16 سنة يجيب
            الطفل بنفسه. نحدد النسخة تلقائيًا من تاريخ الميلاد.
          </p>
        </div>

        <label className="block">
          <span className="font-bold text-navy-900">تاريخ ميلاد الطفل</span>
          <input
            type="date"
            required
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="mt-2 block w-full rounded-xl border border-ivory-200 bg-ivory px-4 py-3 text-base"
          />
        </label>

        <label className="flex items-start gap-3 rounded-xl bg-ivory-200/50 p-4">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-5 w-5 accent-[#b8862f]"
          />
          <span className="leading-7 text-ink/85">
            أنا ولي أمر الطفل، وأوافق على أن يجيب طفلي أو أجيب عنه في هذا الاختبار التربوي، وعلى استخدام الإجابات
            لاقتراح البرنامج المناسب فقط، كما في{" "}
            <Link href="/privacy" className="font-bold text-gold-700 underline">
              سياسة الخصوصية
            </Link>
            .
          </span>
        </label>

        {error ? (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-red-800">
            {error}
          </p>
        ) : null}

        <button type="submit" className="btn-gold w-full text-lg">
          ابدأ الاختبار
        </button>
        <p className="text-center text-xs text-ink/55">أداة تربوية للتوجيه، وليست تشخيصًا نفسيًا أو طبيًا.</p>
      </form>
    );
  }

  if (stage === "questions") {
    const item = ORDERED[index];
    const progress = Math.round((index / ORDERED.length) * 100);
    const selected = answers[item.id];
    return (
      <div className="card mx-auto max-w-xl">
        <div className="flex items-center justify-between text-sm text-ink/60">
          <span>
            العبارة {index + 1} من {ORDERED.length}
          </span>
          <span>{version === "parent" ? "نسخة ولي الأمر" : "نسخة الطفل"}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-ivory-200" aria-hidden>
          <div className="h-full rounded-full bg-gold-500 transition-all" style={{ width: `${progress}%` }} />
        </div>

        <p className="mt-8 min-h-20 text-xl font-bold leading-9 text-navy-900 md:text-2xl">
          {version === "parent" ? item.parent : item.self}
        </p>

        <fieldset className="mt-6">
          <legend className="sr-only">اختر إجابة</legend>
          <div className="grid gap-2 sm:grid-cols-5">
            {likert.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() => answer(o.value)}
                aria-pressed={selected === o.value}
                className={`rounded-xl border px-3 py-3 font-bold transition ${
                  selected === o.value
                    ? "border-gold-500 bg-gold-500 text-navy-900"
                    : "border-ivory-200 bg-ivory hover:border-gold-500"
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 flex justify-between text-sm">
          <button
            type="button"
            onClick={() => (index === 0 ? setStage("intro") : setIndex(index - 1))}
            className="font-bold text-ink/60 hover:text-navy-900"
          >
            → السابق
          </button>
        </div>
      </div>
    );
  }

  // Result
  if (!result) return null;
  const rec = result.recommended;
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-3xl bg-navy-900 p-8 text-ivory">
        <p className="text-gold-300">{rec.length === 1 ? "البرنامج الأنسب لطفلك" : "برنامجان مناسبان لطفلك"}</p>
        <h2 className="mt-2 text-4xl font-bold">
          <span className="gold-text">{rec.map(programName).join(" أو ")}</span>
        </h2>
        {result.allLow ? (
          <p className="mt-4 leading-8 text-ivory/85">
            طفلك في وضع جيد في المجالات الثلاثة. نقترح هذا البرنامج لتعزيز ما عنده والبناء عليه.
          </p>
        ) : null}
        {rec.map((p) => (
          <p key={p} className="mt-4 leading-8 text-ivory/85">
            {recommendationText[p]}
          </p>
        ))}
        {rec.length > 1 ? (
          <p className="mt-4 text-sm text-ivory/70">اختر ما تراه أقرب لطفلك، وستؤكد المقابلة الاختيار.</p>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-3">
          {rec.map((p) => (
            <Link key={p} href={`/register?program=${p}`} className="btn-gold">
              سجّل في برنامج {programName(p)}
            </Link>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="font-bold text-navy-900">مدى الحاجة لكل برنامج (من 100)</h3>
        <ul className="mt-4 space-y-4">
          {PROGRAM_ORDER.map((p) => (
            <li key={p}>
              <div className="flex justify-between text-sm">
                <span className="font-bold">{programName(p)}</span>
                <span className="tabular-nums">{Math.round(result.needScores[p])}</span>
              </div>
              <div className="mt-1 h-3 overflow-hidden rounded-full bg-ivory-200">
                <div
                  className={`h-full rounded-full ${rec.includes(p) ? "bg-gold-500" : "bg-navy-700/40"}`}
                  style={{ width: `${result.needScores[p]}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-ink/55">
          كلما ارتفع الرقم زادت فائدة البرنامج المتوقعة لطفلك. هذه نتيجة توجيهية تربوية وليست تشخيصًا.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 text-sm">
        <Link href="/programs" className="font-bold text-gold-700 underline">
          قارن البرامج الثلاثة
        </Link>
        <button type="button" onClick={restart} className="font-bold text-ink/60 underline">
          أعد الاختبار
        </button>
      </div>
    </div>
  );
}
