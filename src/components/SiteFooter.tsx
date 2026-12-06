import Image from "next/image";
import Link from "next/link";
import { navLinks } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="print:hidden bg-navy-950 text-ivory/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <Image
            src="/images/sarad-logo-full.png"
            alt="شعار سُراد"
            width={560}
            height={376}
            className="h-28 w-auto"
          />
          <p className="mt-4 text-sm leading-7">استوديو الذات: برنامج القيم في جدة، بإشراف مؤسسة سُراد لتنظيم الفعاليات وبالشراكة مع معهد الشبل الإبداعي للتدريب.</p>
        </div>
        <nav aria-label="روابط الموقع">
          <h2 className="mb-3 font-bold text-gold-300">روابط</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="hover:text-gold-300">
                الخصوصية والشروط
              </Link>
            </li>
          </ul>
        </nav>
        <div className="text-sm leading-7">
          <h2 className="mb-3 font-bold text-gold-300">تنبيه مهم</h2>
          <p>
            اختبارات استوديو الذات أدوات تربوية للتعرف على القيم ومتابعة نموها، وليست أدوات تشخيص نفسي أو طبي. إذا كان
            لديك قلق على صحة طفلك النفسية فاستشر مختصًا مرخّصًا.
          </p>
        </div>
      </div>
      <div className="border-t border-gold-500/15 py-4 text-center text-xs text-ivory/50">
        © {new Date().getFullYear()} استوديو الذات · مؤسسة سُراد لتنظيم الفعاليات
      </div>
    </footer>
  );
}
