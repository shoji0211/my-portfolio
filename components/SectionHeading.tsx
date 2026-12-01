type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export default function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';

  return (
    <div className={`max-w-3xl ${alignment}`}>
      <p className="mb-3 text-sm font-bold tracking-[0.18em] text-[#3F665C] uppercase">{eyebrow}</p>
      <h2 className="text-3xl font-bold leading-tight text-[#23364B] sm:text-4xl">{title}</h2>
      {description && <p className="mt-5 leading-8 text-slate-600">{description}</p>}
    </div>
  );
}
