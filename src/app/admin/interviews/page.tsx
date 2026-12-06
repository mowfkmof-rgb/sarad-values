import { db } from "@/lib/db";
import { decideAction, toggleSlotAction } from "@/app/actions/interview";
import { fmtDateTime, programName, statusInfo } from "@/lib/format";
import { CreateSlotsForm } from "@/components/admin/CreateSlotsForm";
import { ageOn } from "@/lib/scoring";

export default async function AdminInterviews() {
  const now = new Date();
  const [slots, bookings] = await Promise.all([
    db.interviewSlot.findMany({
      where: { startsAt: { gt: new Date(now.getTime() - 24 * 3600_000) } },
      orderBy: { startsAt: "asc" },
      include: { _count: { select: { bookings: true } } },
      take: 300,
    }),
    db.interviewBooking.findMany({
      orderBy: { slot: { startsAt: "asc" } },
      include: { slot: true, application: { include: { child: { include: { parent: true } } } } },
      take: 300,
    }),
  ]);

  return (
    <div className="space-y-10">
      <section>
        <h1 className="section-title">المقابلات والقرارات</h1>
        <h2 className="mt-6 text-lg font-bold text-navy-900">المقابلات المحجوزة</h2>
        {bookings.length === 0 ? (
          <p className="card mt-3 text-ink/70">لا توجد مقابلات محجوزة.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {bookings.map((b) => {
              const a = b.application;
              const bd = a.child.birthDate;
              const age = ageOn(new Date(bd.getUTCFullYear(), bd.getUTCMonth(), bd.getUTCDate()), now);
              return (
                <li key={b.id} className="card">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold text-navy-900">
                      {a.child.firstName} ({age} سنة) · {programName(a.programSlug)}
                    </p>
                    <span className={`rounded-full px-3 py-1 text-sm ${statusInfo[a.status].tone}`}>
                      {statusInfo[a.status].label}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink/70">
                    {fmtDateTime(b.slot.startsAt)} · ولي الأمر: {a.child.parent.name} ·{" "}
                    <span dir="ltr">{a.child.parent.phone}</span>
                  </p>
                  {a.decisionNote ? <p className="mt-1 text-sm text-ink/60">ملاحظة: {a.decisionNote}</p> : null}
                  {["INTERVIEW_BOOKED", "ACCEPTED", "REJECTED"].includes(a.status) ? (
                    <form action={decideAction} className="mt-3 flex flex-wrap items-center gap-2">
                      <input type="hidden" name="applicationId" value={a.id} />
                      <input
                        name="note"
                        placeholder="ملاحظة داخلية (اختياري)"
                        className="min-w-48 flex-1 rounded-xl border border-ivory-200 bg-ivory px-3 py-2 text-sm"
                      />
                      <button name="decision" value="ACCEPTED" className="rounded-full bg-green-700 px-4 py-2 text-sm font-bold text-white">
                        قبول
                      </button>
                      <button name="decision" value="REJECTED" className="rounded-full bg-red-700 px-4 py-2 text-sm font-bold text-white">
                        عدم قبول
                      </button>
                    </form>
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section>
        <h2 className="text-lg font-bold text-navy-900">إضافة مواعيد</h2>
        <CreateSlotsForm />
      </section>

      <section>
        <h2 className="text-lg font-bold text-navy-900">المواعيد القادمة</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[560px] rounded-2xl bg-white text-sm shadow-sm">
            <thead>
              <tr className="bg-navy-900 text-ivory">
                <th className="p-3 text-right">الموعد</th>
                <th className="p-3 text-right">المكان</th>
                <th className="p-3 text-right">المحجوز</th>
                <th className="p-3 text-right">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {slots.map((s) => (
                <tr key={s.id} className="border-t border-ivory-200">
                  <td className="p-3">{fmtDateTime(s.startsAt)}</td>
                  <td className="p-3">{s.location}</td>
                  <td className="p-3 tabular-nums">
                    {s._count.bookings} / {s.capacity}
                  </td>
                  <td className="p-3">
                    <form action={toggleSlotAction}>
                      <input type="hidden" name="slotId" value={s.id} />
                      <button className="font-bold text-gold-700 underline">{s.active ? "متاح (إيقاف)" : "موقوف (تفعيل)"}</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
