import Link from 'next/link';

type CtaSectionProps = {
  title?: string;
  description?: string;
};

export default function CtaSection({
  title = 'ホームページのこと、まずはお聞かせください。',
  description = '作りたいものがまだ具体的でなくても大丈夫です。現在のお悩みやご希望を伺い、必要な内容を一緒に整理します。',
}: CtaSectionProps) {
  return (
    <section className="bg-[#23364B] px-5 py-20 text-white sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="mb-3 text-sm font-bold tracking-[0.18em] text-[#BFD2CB] uppercase">Contact</p>
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-5 max-w-2xl leading-8 text-slate-200">{description}</p>
        </div>
        <Link
          href="/contact"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-8 py-3 font-bold text-[#23364B] transition hover:bg-[#F7F4ED] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          制作について相談する
        </Link>
      </div>
    </section>
  );
}
