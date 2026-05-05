type SectionTitleProps = {
  english: string;
  title: string;
  lead?: string;
  light?: boolean;
};

export default function SectionTitle({ english, title, lead, light = false }: SectionTitleProps) {
  return (
    <div className="max-w-3xl">
      <p
        className={`font-display text-sm uppercase tracking-[0.28em] ${
          light ? 'text-white/55' : 'text-accent'
        }`}
      >
        {english}
      </p>
      <h2
        className={`mt-4 font-serif text-3xl font-semibold leading-tight md:text-5xl ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {lead ? (
        <p className={`mt-5 leading-8 ${light ? 'text-white/72' : 'text-muted'}`}>{lead}</p>
      ) : null}
    </div>
  );
}
