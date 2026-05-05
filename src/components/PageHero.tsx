import Image from 'next/image';

type PageHeroProps = {
  english: string;
  title: string;
  lead: string;
  image?: string;
};

export default function PageHero({
  english,
  title,
  lead,
  image = '/images/34318907_m.jpg',
}: PageHeroProps) {
  return (
    <section className="relative min-h-[56vh] overflow-hidden bg-soot pt-28 text-white">
      <Image src={image} alt="" fill priority className="object-cover opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-r from-soot via-soot/62 to-soot/10" />
      <div className="relative mx-auto flex min-h-[46vh] max-w-7xl items-end px-5 pb-16 md:px-8">
        <div className="max-w-3xl">
          <p className="font-display text-sm uppercase tracking-[0.32em] text-white/60">{english}</p>
          <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl leading-8 text-white/75">{lead}</p>
        </div>
      </div>
    </section>
  );
}
