import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "لوحة الإدارة", robots: { index: false } };

const nav = [
  { href: "/admin", label: "نظرة عامة" },
  { href: "/admin/interviews", label: "المقابلات والقرارات" },
  { href: "/admin/quotes", label: "طلبات العروض" },
  { href: "/admin/payments", label: "المدفوعات" },
  { href: "/admin/results", label: "النتائج" },
  { href: "/admin/settings", label: "الإعدادات" },
  { href: "/admin/items", label: "عبارات الاختبارات" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser(["ADMIN", "STAFF"]);
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory-200 pb-4">
        <div>
          <p className="text-sm text-gold-700">لوحة الإدارة</p>
          <p className="font-bold text-navy-900">{user.name}</p>
        </div>
        <nav className="flex flex-wrap gap-2">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-navy-900 shadow-sm hover:bg-gold-300/40">
              {n.label}
            </Link>
          ))}
        </nav>
        <form action={logoutAction}>
          <button className="text-sm font-bold text-ink/60 underline">خروج</button>
        </form>
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}
