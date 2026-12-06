import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { programs } from "@/content/programs";
import { fmtDay } from "@/lib/format";
import { loadForReport } from "@/lib/reportAccess";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = { title: "شهادة إتمام", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function CertificatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { app } = await loadForReport(id);
  const program = programs.find((p) => p.slug === app.programSlug);
  const post = app.assessments.find((a) => a.kind === "POST");
  // The certificate is issued once the program is completed (post-test done).
  if (!program || !post || app.status !== "PAID") notFound();
  const female = app.child.gender === "FEMALE";

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 print:max-w-none print:p-0">
      <style>{`@page { size: A4 landscape; margin: 0 }`}</style>
      <div className="mb-4 flex justify-end print:hidden">
        <PrintButton label="طباعة / حفظ الشهادة PDF" />
      </div>
      <article className="relative flex aspect-[297/210] flex-col items-center justify-center overflow-hidden rounded-3xl bg-navy-900 p-[4%] text-center text-ivory print:rounded-none print:[print-color-adjust:exact]">
        <div className="pointer-events-none absolute inset-[2.5%] rounded-2xl border-2 border-gold-500/80 print:rounded-none" />
        <div className="pointer-events-none absolute inset-[3.5%] rounded-xl border border-gold-300/40 print:rounded-none" />
        <Image src="/images/sarad-logo-tent.png" alt="سُراد" width={600} height={559} className="h-auto w-[18%]" />
        <p className="mt-[2%] text-lg tracking-wide text-gold-300 md:text-2xl">شهادة إتمام</p>
        <p className="mt-[1.5%] text-sm text-ivory/80 md:text-lg">تشهد سُراد بأن</p>
        <h1 className="mt-[1%] text-4xl font-bold md:text-7xl">
          <span className="gold-text">{app.child.firstName}</span>
        </h1>
        <p className="mt-[2%] max-w-[75%] text-base leading-relaxed text-ivory/90 md:text-2xl">
          {female ? "أتمّت" : "أتمّ"} بنجاح برنامج <b className="text-gold-300">{program.name}</b> للقيم «{program.motto}»
        </p>
        <p className="mt-[1%] text-sm text-ivory/75 md:text-lg">{program.values.map((v) => v.name).join(" · ")}</p>
        <div className="mt-[4%] flex w-[70%] items-end justify-between text-xs text-ivory/80 md:text-base">
          <div>
            <p>{fmtDay(post.completedAt)}</p>
            <p className="mt-1 border-t border-gold-500/60 pt-1">التاريخ</p>
          </div>
          <div>
            <p>&nbsp;</p>
            <p className="mt-1 border-t border-gold-500/60 px-8 pt-1">إدارة سُراد</p>
          </div>
        </div>
      </article>
    </section>
  );
}
