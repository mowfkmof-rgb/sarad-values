import Image from "next/image";

export function PageHero({
  title,
  subtitle,
  image = "/images/navy-texture.jpg",
}: {
  title: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-ivory">
      <Image src={image} alt="" fill className="object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-l from-navy-900 to-navy-900/60" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h1 className="text-3xl font-bold md:text-5xl">
          <span className="gold-text">{title}</span>
        </h1>
        {subtitle ? <p className="mt-4 max-w-2xl text-lg leading-8 text-ivory/85">{subtitle}</p> : null}
      </div>
    </section>
  );
}
