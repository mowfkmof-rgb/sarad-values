"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { submitAssessmentAction } from "@/app/actions/assessments";
import { likert } from "@/content/assessments";

type Props = {
  applicationId: string;
  kind: "PRE" | "POST";
  version: "PARENT" | "SELF";
  childName: string;
  female: boolean;
  programName: string;
  items: { id: string; text: string }[];
};

export function ValueScaleQuiz({ applicationId, kind, version, childName, female, programName, items }: Props) {
  const router = useRouter();
  const [stage, setStage] = useState<"intro" | "questions" | "review">("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const self = version === "SELF";

  function answer(v: number) {
    const item = items[index];
    setAnswers((a) => ({ ...a, [item.id]: v }));
    if (index < items.length - 1) setIndex(index + 1);
    else setStage("review");
  }

  function submit() {
    setError("");
    start(async () => {
      const r = await submitAssessmentAction(applicationId, answers);
      if (r.ok) router.push(`/account/results/${applicationId}?done=${kind}`);
      else setError(r.error ?? "تعذّر الحفظ، حاول مرة أخرى.");
    });
  }

  if (stage === "intro") {
    return (
      <div className="card mx-auto max-w-xl space-y-5">
        {self ? (
          <>
            <p className="text-4xl">👋</p>
            <h2 className="text-2xl font-bold text-navy-900">
              أهلًا {childName}! {female ? "جاهزة" : "جاهز"}؟
            </h2>
            <p className="leading-8 text-ink/80">
              هذه {items.length} عبارة عنك. اقرأ كل عبارة واختر كم مرة تحدث معك. لا توجد إجابة صحيحة أو خاطئة، المهم
              أن تكون صادقًا مع نفسك. تأخذ حوالي 5 دقائق.
            </p>
            <p className="rounded-xl bg-ivory-200/60 p-3 text-sm text-ink/70">
              لولي الأمر: سلّم الجهاز لـ{childName} ليجيب بنفسه، ودعه يجيب دون توجيه.
            </p>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-navy-900">
              {kind === "PRE" ? "مقياس القيم: قبل البرنامج" : "مقياس القيم: بعد البرنامج"}
            </h2>
            <p className="leading-8 text-ink/80">
              {items.length} عبارة عن {childName} في الأسابيع الأخيرة. اختر الأقرب لما تلاحظه فعلًا. تأخذ حوالي 5 دقائق.
            </p>
          </>
        )}
        <p className="text-sm text-ink/60">
          برنامج {programName} · {kind === "PRE" ? "الاختبار القبلي" : "الاختبار البعدي"}
        </p>
        <button type="button" onClick={() => setStage("questions")} className="btn-gold w-full text-lg">
          ابدأ
        </button>
        <p className="text-center text-xs text-ink/55">أداة تربوية لمتابعة نمو القيم، وليست تشخيصًا نفسيًا أو طبيًا.</p>
      </div>
    );
  }

  if (stage === "questions") {
    const item = items[index];
    const selected = answers[item.id];
    return (
      <div className="card mx-auto max-w-xl">
        <div className="flex items-center justify-between text-sm text-ink/60">
          <span>
            العبارة {index + 1} من {items.length}
          </span>
          <span>{self ? "نسخة الطفل" : "نسخة ولي الأمر"}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-ivory-200" aria-hidden>
          <div className="h-full rounded-full bg-gold-500 transition-all" style={{ width: `${Math.round((index / items.length) * 100)}%` }} />
        </div>
        <p className="mt-8 min-h-20 text-xl font-bold leading-9 text-navy-900 md:text-2xl">{item.text}</p>
        <div className="mt-6 grid gap-2 sm:grid-cols-5">
          {likert.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => answer(o.value)}
              aria-pressed={selected === o.value}
              className={`rounded-xl border px-3 py-3 font-bold transition ${
                selected === o.value ? "border-gold-500 bg-gold-500 text-navy-900" : "border-ivory-200 bg-ivory hover:border-gold-500"
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <div className="mt-6 text-sm">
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

  return (
    <div className="card mx-auto max-w-xl space-y-5 text-center">
      <p className="text-4xl">🌟</p>
      <h2 className="text-2xl font-bold text-navy-900">{self ? `أحسنت يا ${childName}!` : "انتهت العبارات"}</h2>
      <p className="text-ink/75">اضغط إرسال لحفظ الإجابات. بعد الإرسال لا يمكن تعديلها.</p>
      {error ? (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-red-800">
          {error}
        </p>
      ) : null}
      <button type="button" onClick={submit} disabled={pending} className="btn-gold w-full text-lg disabled:opacity-60">
        {pending ? "لحظة…" : "أرسل الإجابات"}
      </button>
      <button
        type="button"
        onClick={() => {
          setIndex(items.length - 1);
          setStage("questions");
        }}
        className="text-sm font-bold text-ink/60"
      >
        → راجع آخر عبارة
      </button>
    </div>
  );
}
