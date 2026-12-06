import Image from "next/image";
import Link from "next/link";
import type { Program } from "@/content/programs";

export function ProgramCard({ program }: { program: Program }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-ivory-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-44">
        <Image src={program.image} alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-navy-900/10" />
        <div className="absolute bottom-4 right-5 text-ivory">
          <h3 className="text-3xl font-bold text-gold-300">{program.name}</h3>
          <p className="text-sm">«{program.motto}»</p>
        </div>
      </div>
      <div className="p-6">
        <p className="text-lg font-bold text-navy-900">{program.tagline}</p>
        <p className="mt-2 leading-7 text-ink/75">{program.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {program.values.map((v) => (
            <li key={v.name} className="rounded-full bg-gold-300/40 px-3 py-1 text-sm font-semibold text-navy-900">
              {v.name}
            </li>
          ))}
        </ul>
        <Link
          href={`/programs/${program.slug}`}
          className="mt-6 inline-flex font-bold text-gold-700 hover:text-navy-900"
        >
          تفاصيل البرنامج ←
        </Link>
      </div>
    </article>
  );
}
