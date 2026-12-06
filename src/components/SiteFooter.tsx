import Image from "next/image";
import Link from "next/link";
import { sarad, services } from "@/content/sarad";
import { getSettings } from "@/lib/settings";
import { navLinks } from "./SiteHeader";

export async function SiteFooter() {
  const { contact } = await getSettings();
  return (
    <footer className="print:hidden bg-navy-950 text-ivory/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <Image src="/images/sarad-logo-full.png" alt="شعار سُراد" width={560} height={376} className="h-28 w-auto" />
          <p className="mt-4 text-sm leading-7">{sarad.legalName} · {sarad.city}</p>
          <p className="mt-1 text-sm font-bold text-gold-300">{sarad.slogan}</p>
        </div>
        <nav aria-label="روابط الموقع">
          <h2 className="mb-3 font-bold text-gold-300">روابط</h2>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/quote" className="hover:text-gold-300">اطلب عرضًا</Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-gold-300">الخصوصية والشروط</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="خدمات سُراد">
          <h2 className="mb-3 font-bold text-gold-300">خدماتنا</h2>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-gold-300">{s.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/services/experience#outside-the-field" className="hover:text-gold-300">برنامج «خارج الملعب»</Link>
            </li>
            <li>
              <Link href="/studio" className="hover:text-gold-300">استوديو الذات (برنامج القيم)</Link>
            </li>
          </ul>
        </nav>
        <div className="text-sm leading-7">
          <h2 className="mb-3 font-bold text-gold-300">تواصل معنا</h2>
          <ul className="space-y-1">
            {contact.whatsapp ? (
              <li>واتساب: <a className="hover:text-gold-300" dir="ltr" href={`https://wa.me/${contact.whatsapp}`}>+{contact.whatsapp}</a></li>
            ) : null}
            {contact.email ? (
              <li>البريد: <a className="hover:text-gold-300" dir="ltr" href={`mailto:${contact.email}`}>{contact.email}</a></li>
            ) : null}
            {contact.instagram ? (
              <li>إنستغرام: <a className="hover:text-gold-300" dir="ltr" href={`https://instagram.com/${contact.instagram}`}>@{contact.instagram}</a></li>
            ) : null}
          </ul>
          <p className="mt-4 text-xs leading-6 text-ivory/55">
            اختبارات استوديو الذات أدوات تربوية وليست أدوات تشخيص نفسي أو طبي. إذا كان لديك قلق على صحة طفلك النفسية فاستشر مختصًا مرخّصًا.
          </p>
        </div>
      </div>
      <div className="border-t border-gold-500/15 py-4 text-center text-xs text-ivory/50">
        © {new Date().getFullYear()} {sarad.legalName} · استوديو الذات بالشراكة مع معهد الشبل الإبداعي للتدريب
      </div>
    </footer>
  );
}
