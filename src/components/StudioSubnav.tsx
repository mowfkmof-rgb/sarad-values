"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Paths that belong to the استوديو الذات (values program) section.
const STUDIO_PREFIXES = ["/studio", "/programs", "/assessments", "/fees", "/faq", "/diagnostic", "/register"];

export function isStudioPath(path: string) {
  return STUDIO_PREFIXES.some((p) => path === p || path.startsWith(p + "/"));
}

/** Second row under the main header, shown only inside the استوديو الذات section. */
export function StudioSubnav({ links }: { links: { href: string; label: string }[] }) {
  const path = usePathname() ?? "/";
  if (!isStudioPath(path)) return null;
  return (
    <div className="border-t border-gold-500/15 bg-navy-950/80">
      <div className="mx-auto flex max-w-6xl items-center gap-4 overflow-x-auto px-4 py-2 text-sm">
        <Link href="/studio" className="shrink-0 font-bold text-gold-300">
          استوديو الذات
        </Link>
        <span aria-hidden className="h-4 w-px shrink-0 bg-gold-500/30" />
        <nav aria-label="قائمة استوديو الذات" className="flex-1">
          <ul className="flex items-center gap-4 whitespace-nowrap">
            {links.slice(1).map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={path === l.href ? "page" : undefined}
                  className={`transition hover:text-gold-300 ${path === l.href ? "text-gold-300" : "text-ivory/75"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/diagnostic" className="shrink-0 rounded-full border border-gold-500/50 px-3 py-1 text-xs font-bold text-gold-300 hover:bg-gold-500/10">
          اكتشف البرنامج الأنسب
        </Link>
      </div>
    </div>
  );
}
