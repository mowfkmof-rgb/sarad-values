"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { isProgram, nextTestFor } from "@/lib/assessments";
import { cleanAnswers, scoreValueScale } from "@/lib/valueScale";
import { getSettings } from "@/lib/settings";

/** Saves a completed pre/post test. Kind and version are decided on the server, never by the browser. */
export async function submitAssessmentAction(applicationId: string, answers: unknown): Promise<{ ok: boolean; error?: string }> {
  const user = await requireUser(["PARENT"]);
  const app = await db.application.findFirst({
    where: { id: applicationId, child: { parentId: user.id } },
    include: { child: true, assessments: true },
  });
  if (!app || !isProgram(app.programSlug)) return { ok: false, error: "الطلب غير موجود." };
  const next = await nextTestFor(app);
  if (!next.kind) return { ok: false, error: "لا يوجد اختبار متاح الآن لهذا الطفل." };
  let clean;
  try {
    clean = cleanAnswers(app.programSlug, answers, (await getSettings()).valueScale);
  } catch {
    return { ok: false, error: "أجب عن جميع العبارات ثم أرسل." };
  }
  try {
    await db.assessment.create({
      data: {
        applicationId: app.id,
        kind: next.kind,
        version: next.version,
        ageAtTest: next.age,
        answers: clean,
        scores: scoreValueScale(app.programSlug, clean, (await getSettings()).valueScale),
      },
    });
  } catch {
    return { ok: false, error: "تم حفظ هذا الاختبار من قبل." };
  }
  revalidatePath("/account");
  return { ok: true };
}

/** Staff opens the post-test for one application (end of program). */
export async function openPostTestAction(form: FormData) {
  await requireUser(["ADMIN", "STAFF"]);
  const id = String(form.get("applicationId") ?? "");
  await db.application.updateMany({ where: { id, status: "PAID", postOpenedAt: null }, data: { postOpenedAt: new Date() } });
  revalidatePath("/admin/results");
}

/** Staff opens the post-test for every paid child in a program who has done the pre-test. */
export async function openPostForProgramAction(form: FormData) {
  await requireUser(["ADMIN", "STAFF"]);
  const program = String(form.get("program") ?? "");
  if (!isProgram(program)) return;
  await db.application.updateMany({
    where: { programSlug: program, status: "PAID", postOpenedAt: null, assessments: { some: { kind: "PRE" } } },
    data: { postOpenedAt: new Date() },
  });
  revalidatePath("/admin/results");
}

/** Staff writes the coach's note shown in the parent report. */
export async function saveReportNoteAction(_p: { ok?: boolean; error?: string } | undefined, form: FormData) {
  await requireUser(["ADMIN", "STAFF"]);
  const id = String(form.get("applicationId") ?? "");
  const note = String(form.get("reportNote") ?? "").trim().slice(0, 2000);
  await db.application.update({ where: { id }, data: { reportNote: note || null } });
  revalidatePath(`/admin/results/${id}`);
  return { ok: true };
}
