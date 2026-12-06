"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import type { FormState } from "@/lib/validation";

/** Parent books (or changes) an interview slot for one of their applications. */
export async function bookInterviewAction(_prev: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser(["PARENT"]);
  const applicationId = String(form.get("applicationId") ?? "");
  const slotId = String(form.get("slotId") ?? "");
  if (!slotId) return { error: "اختر موعدًا." };

  const app = await db.application.findFirst({
    where: { id: applicationId, child: { parentId: user.id } },
    include: { booking: true },
  });
  if (!app) return { error: "الطلب غير موجود." };
  if (!["SUBMITTED", "INTERVIEW_BOOKED"].includes(app.status)) return { error: "لا يمكن تغيير موعد هذا الطلب." };

  try {
    await db.$transaction(async (tx) => {
      const slot = await tx.interviewSlot.findUnique({
        where: { id: slotId },
        include: { _count: { select: { bookings: true } } },
      });
      if (!slot || !slot.active || slot.startsAt <= new Date()) throw new Error("الموعد غير متاح.");
      const taken = slot._count.bookings - (app.booking?.slotId === slotId ? 1 : 0);
      if (taken >= slot.capacity) throw new Error("هذا الموعد محجوز، اختر موعدًا آخر.");
      if (app.booking) await tx.interviewBooking.delete({ where: { id: app.booking.id } });
      await tx.interviewBooking.create({ data: { slotId, applicationId: app.id } });
      await tx.application.update({ where: { id: app.id }, data: { status: "INTERVIEW_BOOKED" } });
    }, { isolationLevel: "Serializable" });
  } catch (e) {
    return { error: e instanceof Error && /[؀-ۿ]/.test(e.message) ? e.message : "تعذّر الحجز، حاول مرة أخرى." };
  }
  revalidatePath("/account");
  redirect("/account?booked=1");
}

const slotSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "اختر التاريخ."),
  time: z.string().regex(/^\d{2}:\d{2}$/, "اختر الوقت."),
  count: z.coerce.number().int().min(1).max(20),
  durationMin: z.coerce.number().int().min(10).max(120),
  location: z.string().trim().min(2).max(120),
});

/** Admin creates consecutive interview slots (times are Riyadh time, UTC+3). */
export async function createSlotsAction(_prev: FormState, form: FormData): Promise<FormState> {
  await requireUser(["ADMIN", "STAFF"]);
  const parsed = slotSchema.safeParse(Object.fromEntries(form.entries()));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "بيانات غير صحيحة." };
  const { date, time, count, durationMin, location } = parsed.data;
  const start = new Date(`${date}T${time}:00+03:00`);
  if (start <= new Date()) return { error: "اختر وقتًا في المستقبل." };
  await db.interviewSlot.createMany({
    data: Array.from({ length: count }, (_, i) => ({
      startsAt: new Date(start.getTime() + i * durationMin * 60_000),
      durationMin,
      location,
    })),
  });
  revalidatePath("/admin/interviews");
  return {};
}

export async function toggleSlotAction(form: FormData) {
  await requireUser(["ADMIN", "STAFF"]);
  const id = String(form.get("slotId"));
  const slot = await db.interviewSlot.findUnique({ where: { id } });
  if (slot) await db.interviewSlot.update({ where: { id }, data: { active: !slot.active } });
  revalidatePath("/admin/interviews");
}

/** Admin records the interview decision. Acceptance opens payment for the parent. */
export async function decideAction(form: FormData) {
  await requireUser(["ADMIN", "STAFF"]);
  const id = String(form.get("applicationId"));
  const decision = String(form.get("decision"));
  const note = String(form.get("note") ?? "").slice(0, 500) || null;
  if (decision !== "ACCEPTED" && decision !== "REJECTED") return;
  await db.application.updateMany({
    where: { id, status: { in: ["INTERVIEW_BOOKED", "ACCEPTED", "REJECTED"] } },
    data: { status: decision, decisionAt: new Date(), decisionNote: note },
  });
  revalidatePath("/admin/interviews");
}
