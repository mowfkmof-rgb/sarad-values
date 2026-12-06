import type { ApplicationStatus } from "@prisma/client";
import { programs } from "@/content/programs";

const LOCALE = "ar-SA-u-ca-gregory-nu-latn";
const TZ = "Asia/Riyadh";

export const fmtDateTime = (d: Date) =>
  new Intl.DateTimeFormat(LOCALE, { timeZone: TZ, weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" }).format(d);

export const fmtDay = (d: Date) =>
  new Intl.DateTimeFormat(LOCALE, { timeZone: TZ, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d);

export const fmtTime = (d: Date) =>
  new Intl.DateTimeFormat(LOCALE, { timeZone: TZ, hour: "numeric", minute: "2-digit" }).format(d);

export const fmtDate = (d: Date) =>
  new Intl.DateTimeFormat(LOCALE, { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }).format(d);

export const programName = (slug: string) => programs.find((p) => p.slug === slug)?.name ?? slug;

export const statusInfo: Record<ApplicationStatus, { label: string; tone: string }> = {
  SUBMITTED: { label: "بانتظار حجز المقابلة", tone: "bg-ivory-200 text-ink" },
  INTERVIEW_BOOKED: { label: "المقابلة محجوزة", tone: "bg-blue-50 text-blue-900" },
  ACCEPTED: { label: "مقبول، بانتظار الدفع", tone: "bg-gold-300/40 text-navy-900" },
  REJECTED: { label: "لم يُقبل هذه المرة", tone: "bg-red-50 text-red-800" },
  PAID: { label: "مسجّل ومدفوع", tone: "bg-green-50 text-green-900" },
  CANCELLED: { label: "ملغى", tone: "bg-ivory-200 text-ink/60" },
};
