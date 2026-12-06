import Link from "next/link";
import { PageHero } from "./PageHero";

export function ComingSoon({ title, text }: { title: string; text: string }) {
  return (
    <>
      <PageHero title={title} />
      <section className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="card">
          <p className="text-lg leading-8 text-ink/80">{text}</p>
          <Link href="/" className="btn-navy mt-6">
            العودة للرئيسية
          </Link>
        </div>
      </section>
    </>
  );
}
