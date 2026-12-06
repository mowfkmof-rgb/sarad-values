import Link from "next/link";
import { notFound } from "next/navigation";
import { QuoteStatusForm } from "@/components/admin/QuoteStatusForm";
import { formatOptions, labelOf, orgTypes, outsideTheField, quoteServices, venueTypes } from "@/content/sarad";
import { db } from "@/lib/db";
import { fmtDateTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminQuote({ params }: { params: Promise<{ id: string }> }) {
  const q = await db.quoteRequest.findUnique({ where: { id: (await params).id } });
  if (!q) notFound();
  const exp = q.experiences.map((k) => outsideTheField.experiences.find((e) => e.key === k)?.name ?? k).join("، ");
  const ages = q.ageFrom || q.ageTo ? `${q.ageFrom ?? "؟"} – ${q.ageTo ?? "؟"} سنة` : "";
  const wa = q.phone.replace(/^0/, "966");
  const rows: [string, React.ReactNode][] = [
    ["الجهة", `${q.orgName} (${labelOf(orgTypes, q.orgType)})`],
    ["المدينة", q.city],
    ["المسؤول", q.jobTitle ? `${q.contactName} · ${q.jobTitle}` : q.contactName],
    ["الجوال", <span key="p" dir="ltr">{q.phone}</span>],
    ["البريد", q.email ? <span key="e" dir="ltr">{q.email}</span> : ""],
    ["الخدمة", labelOf(quoteServices, q.service)],
    ["تجارب «خارج الملعب»", exp],
    ["شكل التنفيذ", labelOf(formatOptions, q.format)],
    ["مكان التنفيذ", labelOf(venueTypes, q.venue)],
    ["عدد المشاركين", q.participants ?? ""],
    ["الأعمار", ages],
    ["التاريخ المفضّل", q.preferredDate ?? ""],
    ["الميزانية التقريبية", q.budget ?? ""],
    ["تفاصيل إضافية", q.notes ?? ""],
    ["تاريخ الطلب", fmtDateTime(q.createdAt)],
    ["موافقة التواصل", fmtDateTime(q.consentAt)],
  ];

  return (
    <div>
      <Link href="/admin/quotes" className="text-sm font-bold text-gold-700 underline">→ كل الطلبات</Link>
      <h1 className="section-title mt-3">طلب عرض: {q.orgName}</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <dl className="card grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[10rem_1fr] lg:col-span-2">
          {rows
            .filter(([, v]) => v !== "" && v !== null)
            .map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-bold text-navy-900">{k}</dt>
                <dd className="whitespace-pre-wrap text-ink/80">{v}</dd>
              </div>
            ))}
        </dl>
        <div className="space-y-4">
          <div className="card space-y-2">
            <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="btn-gold w-full">مراسلة عبر واتساب</a>
            <a href={`tel:${q.phone}`} className="btn-navy w-full">اتصال</a>
            {q.email ? <a href={`mailto:${q.email}`} className="btn-outline w-full !text-navy-900">إرسال بريد</a> : null}
          </div>
          <QuoteStatusForm id={q.id} status={q.status} adminNote={q.adminNote ?? ""} />
        </div>
      </div>
    </div>
  );
}
