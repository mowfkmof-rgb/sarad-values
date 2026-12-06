import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { isProgram, nextTestFor } from "@/lib/assessments";
import { programName } from "@/lib/format";
import { orderedItems } from "@/lib/valueScale";
import { ValueScaleQuiz } from "@/components/ValueScaleQuiz";
import { getSettings } from "@/lib/settings";

export const metadata: Metadata = { title: "مقياس القيم" };
export const dynamic = "force-dynamic";

const reasonText = {
  not_paid: "يتاح المقياس بعد إتمام التسجيل والدفع.",
  no_consent: "لا توجد موافقة سارية على الاختبارات لهذا الطفل.",
  age: "عمر الطفل خارج الفئة 8 إلى 16 سنة.",
  waiting_post: "أكملتم الاختبار القبلي ✓ سيُفتح الاختبار البعدي في نهاية البرنامج.",
  done: "أكملتم الاختبارين ✓",
};

export default async function AssessPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser(["PARENT"]);
  const { id } = await params;
  const app = await db.application.findFirst({
    where: { id, child: { parentId: user.id } },
    include: { child: true, assessments: true },
  });
  if (!app || !isProgram(app.programSlug)) notFound();
  const next = await nextTestFor(app);

  return (
    <section className="mx-auto max-w-2xl px-4 py-10 md:py-14">
      <Link href="/account" className="text-sm font-bold text-ink/60">
        → العودة لحسابي
      </Link>
      <div className="mt-6">
        {next.kind ? (
          <ValueScaleQuiz
            applicationId={app.id}
            kind={next.kind}
            version={next.version}
            childName={app.child.firstName}
            female={app.child.gender === "FEMALE"}
            programName={programName(app.programSlug)}
            items={orderedItems(app.programSlug, (await getSettings()).valueScale).map((it) => ({ id: it.id, text: next.version === "SELF" ? it.self : it.parent }))}
          />
        ) : (
          <div className="card text-center">
            <p className="text-lg text-navy-900">{reasonText[next.reason]}</p>
            {app.assessments.length > 0 ? (
              <Link href={`/account/results/${app.id}`} className="btn-gold mt-5 inline-block px-5 py-3">
                عرض النتائج
              </Link>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
