import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { fmtDay, fmtTime, programName } from "@/lib/format";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = { title: "حجز المقابلة" };

export default async function InterviewPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser(["PARENT"]);
  const { id } = await params;
  const app = await db.application.findFirst({
    where: { id, child: { parentId: user.id } },
    include: { child: true, booking: true },
  });
  if (!app) notFound();

  const slots = await db.interviewSlot.findMany({
    where: { active: true, startsAt: { gt: new Date() } },
    orderBy: { startsAt: "asc" },
    include: { _count: { select: { bookings: true } } },
    take: 200,
  });
  const free = slots.filter((s) => s._count.bookings < s.capacity || s.id === app.booking?.slotId);

  // Group by day for display
  const days = new Map<string, { label: string; slots: { id: string; time: string; location: string }[] }>();
  for (const s of free) {
    const label = fmtDay(s.startsAt);
    if (!days.has(label)) days.set(label, { label, slots: [] });
    days.get(label)!.slots.push({ id: s.id, time: fmtTime(s.startsAt), location: s.location });
  }

  const editable = ["SUBMITTED", "INTERVIEW_BOOKED"].includes(app.status);

  return (
    <section className="mx-auto max-w-2xl px-4 py-10 md:py-14">
      <Link href="/account" className="text-sm font-bold text-ink/60">
        → حسابي
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-navy-900">حجز موعد المقابلة</h1>
      <p className="mt-2 text-ink/75">
        {app.child.firstName} · برنامج {programName(app.programSlug)}. المقابلة شخصية وقصيرة، ويحضرها الطفل مع ولي
        الأمر.
      </p>

      {!editable ? (
        <p className="card mt-6">لا يمكن تغيير موعد هذا الطلب.</p>
      ) : days.size === 0 ? (
        <p className="card mt-6 text-ink/75">
          لا توجد مواعيد متاحة الآن. سيضيف فريق سُراد مواعيد جديدة قريبًا، فعد لاحقًا.
        </p>
      ) : (
        <BookingForm applicationId={app.id} days={[...days.values()]} currentSlotId={app.booking?.slotId} />
      )}
    </section>
  );
}
