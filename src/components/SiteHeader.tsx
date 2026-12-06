import Image from "next/image";
import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { StudioSubnav } from "./StudioSubnav";

export const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/services", label: "خدماتنا" },
  { href: "/studio", label: "استوديو الذات" },
  { href: "/audience", label: "لمن نقدّم" },
  { href: "/contact", label: "تواصل معنا" },
];

export const studioLinks = [
  { href: "/studio", label: "نظرة عامة" },
  { href: "/studio/about", label: "عن البرنامج" },
  { href: "/programs", label: "البرامج" },
  { href: "/assessments", label: "الاختبارات" },
  { href: "/fees", label: "الرسوم والتسجيل" },
  { href: "/faq", label: "الأسئلة الشائعة" },
];

export async function SiteHeader() {
  const user = await currentUser();
  const accountHref = user ? (user.role === "PARENT" ? "/account" : "/admin") : "/login";
  const accountLabel = user ? (user.role === "PARENT" ? "حسابي" : "لوحة الإدارة") : "دخول";
  return (
    <header className="print:hidden sticky top-0 z-40 border-b border-gold-500/20 bg-navy-900/95 text-ivory backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center" aria-label="سُراد لتنظيم الفعاليات، الصفحة الرئيسية">
          <Image
            src="/images/sarad-logo-tent.png"
            alt="شعار سُراد لتنظيم الفعاليات"
            width={600}
            height={559}
            priority
            className="h-16 w-auto md:h-20"
          />
        </Link>

        <nav aria-label="القائمة الرئيسية" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <Link href="/quote" className="btn-gold px-4 py-2 text-sm">
              اطلب عرضًا
            </Link>
          </span>
          <Link href={accountHref} className="hidden text-sm text-ivory/80 hover:text-gold-300 sm:inline">
            {accountLabel}
          </Link>

          {/* Mobile menu: works without JavaScript */}
          <details className="relative lg:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-gold-500/40"
              aria-label="فتح القائمة"
            >
              <span aria-hidden className="text-xl leading-none text-gold-300">☰</span>
            </summary>
            <nav
              aria-label="قائمة الجوال"
              className="absolute left-0 mt-2 max-h-[80vh] w-64 overflow-y-auto rounded-2xl border border-gold-500/30 bg-navy-900 p-3 shadow-xl"
            >
              <ul className="flex flex-col">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block rounded-lg px-3 py-2 hover:bg-navy-800">
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={accountHref} className="block rounded-lg px-3 py-2 hover:bg-navy-800">
                    {accountLabel}
                  </Link>
                </li>
                <li className="mt-2">
                  <Link href="/quote" className="btn-gold w-full py-2 text-sm">
                    اطلب عرضًا
                  </Link>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
      <StudioSubnav links={studioLinks} />
    </header>
  );
}
