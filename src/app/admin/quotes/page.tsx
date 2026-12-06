import Link from "next/link";
import type { QuoteStatus } from "@prisma/client";
import { labelOf, orgTypes, quoteServices, quoteStatuses } from "@/content/sarad";
import { db } from "@/lib/db";
import { fmtDateTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminQuotes({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const filter = quoteStatuses.some((s) => s.value === status) ? (status as QuoteStatus) : undefined;
  const [quotes, counts] = await Promise.all([
    db.quoteRequest.findMany({ where: filter ? { status: filter } : undefined, orderBy: { createdAt: "desc" }, take: 300 }),
    db.quoteRequest.groupBy({ by: ["status"], _count: true }),
  ]);
  const countOf = (s: string) => counts.find((c) => c.status === s)?._count ?? 0;
  const total = counts.reduce((n, c) => n + c._count, 0);

  return (
    <div>
      <h1 className="section-title">طلبات العروض</h1>
      <p className="mt-2 text-ink/70">الطلبات التي ترسلها الجهات من صفحة «اطلب عرضًا». افتح الطلب لتغيير حالته أو كتابة ملاحظة.</p>
      <nav className="mt-6 flex flex-wrap gap-2 text-sm" aria-label="تصفية حسب الحالة">
        <Link href="/admin/quotes" className={`rounded-full px-4 py-2 font-bold ${!filter ? "bg-navy-900 text-ivory" : "bg-white text-navy-900"}`}>
          الكل ({total})
        </Link>
        {quoteStatuses.map((s) => (
          <Link
            key={s.value}
            href={`/admin/quotes?status=${s.value}`}
            className={`rounded-full px-4 py-2 font-bold ${filter === s.value ? "bg-navy-900 text-ivory" : "bg-white text-navy-900"}`}
          >
            {s.label} ({countOf(s.value)})
          </Link>
        ))}
      </nav>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse rounded-2xl bg-white text-sm shadow-sm">
          <thead>
            <tr className="bg-navy-900 text-ivory">
              <th className="p-3 text-right">التاريخ</th>
              <th className="p-3 text-right">الجهة</th>
              <th className="p-3 text-right">المسؤول</th>
              <th className="p-3 text-right">الخدمة</th>
              <th className="p-3 text-right">الحالة</th>
              <th className="p-3 text-right">إجراء</th>
            </tr>
          </thead>
          <tbody>
            {quotes.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-ink/60">لا توجد طلبات بعد.</td>
              </tr>
            ) : (
              quotes.map((q) => {
                const st = quoteStatuses.find((s) => s.value === q.status)!;
                return (
                  <tr key={q.id} className="border-t border-ivory-200">
                    <td className="p-3 whitespace-nowrap">{fmtDateTime(q.createdAt)}</td>
                    <td className="p-3">
                      <p className="font-bold">{q.orgName}</p>
                      <p className="text-xs text-ink/60">{labelOf(orgTypes, q.orgType)} · {q.city}</p>
                    </td>
                    <td className="p-3">
                      <p>{q.contactName}</p>
                      <a href={`tel:${q.phone}`} dir="ltr" className="text-xs text-gold-700 underline">{q.phone}</a>
                    </td>
                    <td className="p-3">{labelOf(quoteServices, q.service)}</td>
                    <td className="p-3">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold ${st.tone}`}>{st.label}</span>
                    </td>
                    <td className="p-3">
                      <Link href={`/admin/quotes/${q.id}`} className="font-bold text-gold-700 underline">فتح</Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
