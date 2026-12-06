import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { sarad } from "@/content/sarad";

export const metadata: Metadata = { title: "من نحن" };

export default function AboutPage() {
  return (
    <>
      <PageHero title="من نحن" />
      <section className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 md:grid-cols-5">
        <div className="flex justify-center md:col-span-2">
          <div className="rounded-3xl bg-navy-900 p-8">
            <Image src="/images/sarad-logo-tent.png" alt="شعار سُراد" width={600} height={559} className="h-48 w-auto" />
          </div>
        </div>
        <div className="md:col-span-3">
          <p className="text-lg leading-9 text-ink/80">{sarad.intro}</p>
          <p className="mt-6 leading-8 text-ink/65">
            اسم «سُراد» مستلهم من «السرادق» والخيمة الجامعة، رمزًا لمكان يجمع الناس حول المعرفة والمرح والتجربة.
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-5xl gap-12 px-6 md:grid-cols-3">
          <div>
            <h2 className="font-bold text-gold-700">رؤيتنا</h2>
            <p className="mt-3 leading-8 text-ink/75">{sarad.vision}</p>
          </div>
          <div>
            <h2 className="font-bold text-gold-700">رسالتنا</h2>
            <p className="mt-3 leading-8 text-ink/75">{sarad.mission}</p>
          </div>
          <div>
            <h2 className="font-bold text-gold-700">قيمنا</h2>
            <p className="mt-3 leading-8 text-ink/75">{sarad.values.join("، ")}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
