import type { Level } from "@/lib/scoring";

/** Short, non-clinical guidance per level for the parent report. Editable wording; not a diagnosis. */
export const reportLevelText: Record<Level, string> = {
  needs_support: "قيمة تحتاج دعمًا إضافيًا. مواقف يومية قصيرة في البيت، مع تشجيع كل محاولة، تصنع فرقًا كبيرًا.",
  average: "بداية طيبة. الاستمرار والتذكير اللطيف يرسّخان هذه القيمة أكثر.",
  good: "قيمة راسخة. شجّعوه أن يكون قدوة فيها لإخوته وأصدقائه.",
};
