import type { Metadata } from "next";
import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { ageOn } from "@/lib/scoring";
import { fmtDate, fmtDateTime, programName, statusInfo } from "@/lib/format";

export const metadata: Metadata = { title: "حسابي" };

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string; booked?: string }>;
}) {
  const user = await requireUser(["PARENT"]);
  const sp = await searchParams;
  const children = await db.child.findMany({
    where: { parentId: user.id },
    orderBy: { createdAt: "asc" },
    include: {
      applications: { orderBy: { createdAt: "desc" }, include: {
          booking: { include: { slot: true } },
          assessments: { select: { kind: true } },
          payments: { where: { invoice: { isNot: null } }, include: { invoice: true }, orderBy: { createdAt: "desc" }, take: 1 },
        },
      },
    },
  });

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 md:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-gold-700">أهلًا</p>
          <h1 className="text-3xl font-bold text-navy-900">{user.name}</h1>
        </div>
        <form action={logoutAction}>
          <button className="text-sm font-bold text-ink/60 underline">تسجيل الخروج</button>
        </form>
      </div>

      {sp.registered ? (
        <p className="mt-6 rounded-2xl bg-green-50 p-4 text-green-900">
          تم التسجيل بنجاح ✓ الخطوة التالية: احجز موعد المقابلة.
        </p>
      ) : null}
      {sp.booked ? (
        <p className="mt-6 rounded-2xl bg-green-50 p-4 text-green-900">تم حجز موعد المقابلة ✓ نراكم قريبًا.</p>
      ) : null}

      <div className="mt-8 flex items-center justify-between">
        <h2 className="section-title">أطفالي</h2>
        <Link href="/register" className="btn-navy px-4 py-2 text-sm">
          + أضف طفلًا
        </Link>
      </div>

      {children.length === 0 ? (
        <p className="card mt-4 text-ink/70">لم تضف أي طفل بعد.</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {children.map((c) => (
            <li key={c.id} className="card">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-navy-900">{c.firstName}</h3>
                <span className="text-sm text-ink/60">
                  {ageOn(new Date(c.birthDate.getUTCFullYear(), c.birthDate.getUTCMonth(), c.birthDate.getUTCDate()), new Date())} سنة ·
                  مواليد {fmtDate(c.birthDate)}
                </span>
              </div>
              <ul className="mt-4 space-y-3">
                {c.applications.map((a) => (
                  <li key={a.id} className="rounded-xl border border-ivory-200 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold">برنامج {programName(a.programSlug)}</span>
                      <span className={`rounded-full px-3 py-1 text-sm font-semibold ${statusInfo[a.status].tone}`}>
                        {statusInfo[a.status].label}
                      </span>
                    </div>
                    {a.booking ? (
                      <p className="mt-2 text-sm text-ink/75">
                        موعد المقابلة: {fmtDateTime(a.booking.slot.startsAt)} · {a.booking.slot.location}
                      </p>
                    ) : null}
                    <div className="mt-3 flex flex-wrap gap-3">
                      {a.status === "SUBMITTED" ? (
                        <Link href={`/account/interview/${a.id}`} className="btn-gold px-4 py-2 text-sm">
                          احجز موعد المقابلة
                        </Link>
                      ) : null}
                      {a.status === "INTERVIEW_BOOKED" ? (
                        <Link href={`/account/interview/${a.id}`} className="text-sm font-bold text-gold-700 underline">
                          تغيير الموعد
                        </Link>
                      ) : null}
                      {a.status === "ACCEPTED" ? (
                        <Link href={`/account/pay/${a.id}`} className="btn-gold px-4 py-2 text-sm">
                          ادفع الرسوم وثبّت المقعد
                        </Link>
                      ) : null}
                      {a.status === "PAID" && !a.assessments.some((x) => x.kind === "PRE") ? (
                        <Link href={`/account/assess/${a.id}`} className="btn-gold px-4 py-2 text-sm">
                          ابدأ مقياس القيم (قبل البرنامج)
                        </Link>
                      ) : null}
                      {a.status === "PAID" && a.postOpenedAt && !a.assessments.some((x) => x.kind === "POST") ? (
                        <Link href={`/account/assess/${a.id}`} className="btn-gold px-4 py-2 text-sm">
                          مقياس القيم بعد البرنامج
                        </Link>
                      ) : null}
                      {a.assessments.length > 0 ? (
                        <Link href={`/account/results/${a.id}`} className="text-sm font-bold text-navy-900 underline">
                          النتائج
                        </Link>
                      ) : null}
                      {a.payments[0]?.invoice ? (
                        <Link href={`/invoices/${a.payments[0].invoice.id}`} className="text-sm font-bold text-gold-700 underline">
                          الفاتورة
                        </Link>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
