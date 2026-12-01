import type { Metadata } from 'next';
import Image from 'next/image';
import CtaSection from '../../components/CtaSection';
import { featuredWorks } from '../../data/works';
import { createPageMetadata } from '../../lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: '制作実績',
  description: 'MS WEBの自主制作実績をご紹介します。コスメLPとフィットネスLPは、デザインからコーディングまで一貫して制作しています。',
  path: '/works',
});

export default function Works() {
  return (
    <>
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold tracking-[0.18em] text-[#3F665C] uppercase">Works</p>
          <h1 className="mt-4 text-4xl font-extrabold text-[#23364B] sm:text-6xl">制作実績</h1>
          <p className="mt-7 max-w-3xl text-lg leading-9 text-slate-600">
            現在公開している2件は、いずれも自主制作です。実案件や顧客実績ではありません。想定した利用者と目的を決め、デザインからコーディングまで制作しました。
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-28">
          {featuredWorks.map((work, index) => (
            <article id={work.id} key={work.id} className="scroll-mt-28">
              <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                <div className={`relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-[#E4E8E3] ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Image src={work.image!} alt={`${work.title}のファーストビュー`} fill priority={index === 0} sizes="(max-width: 1023px) 100vw, 55vw" className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#3F665C]">{work.category}</p>
                  <h2 className="mt-3 text-3xl font-bold text-[#23364B] sm:text-4xl">{work.title}</h2>
                  <p className="mt-5 leading-8 text-slate-600">{work.summary}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {work.technologies.map((technology) => <span key={technology} className="rounded-full bg-[#E4E8E3] px-3 py-1 text-xs font-bold text-[#23364B]">{technology}</span>)}
                  </div>
                  {work.demoUrl && (
                    <a href={work.demoUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-full bg-[#527D70] px-6 py-3 font-bold text-white hover:bg-[#3F665C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527D70]">
                      デモサイトを見る <span aria-hidden="true" className="ml-2">↗</span>
                    </a>
                  )}
                  {work.note && <p className="mt-3 text-xs leading-6 text-slate-500">{work.note}</p>}
                </div>
              </div>
              <div className="mt-12 grid gap-8 border-t border-[#D5DDD8] pt-10 md:grid-cols-3">
                <div><h3 className="text-sm font-bold text-[#3F665C]">想定ターゲット</h3><p className="mt-3 leading-7 text-slate-600">{work.target}</p></div>
                <div><h3 className="text-sm font-bold text-[#3F665C]">制作目的</h3><p className="mt-3 leading-7 text-slate-600">{work.purpose}</p></div>
                <div><h3 className="text-sm font-bold text-[#3F665C]">担当範囲</h3><p className="mt-3 leading-7 text-slate-600">{work.role}</p></div>
              </div>
              <div className="mt-8 rounded-2xl bg-[#F7F4ED] p-7">
                <h3 className="font-bold text-[#23364B]">デザイン・構成上の工夫</h3>
                <ul className="mt-4 grid gap-3 text-sm leading-7 text-slate-600 md:grid-cols-3">
                  {work.details.map((detail) => <li key={detail} className="flex gap-3"><span className="text-[#3F665C]">●</span>{detail}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaSection title="このようなサイトを作りたい方へ。" description="掲載作品の雰囲気や構成をもとに、ご希望を伺います。作りたいものが具体的でない段階でもご相談いただけます。" />
    </>
  );
}
