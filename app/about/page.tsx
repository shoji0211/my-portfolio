import type { Metadata } from 'next';
import CtaSection from '../../components/CtaSection';
import { createPageMetadata } from '../../lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'MS WEBについて',
  description: '栃木・宇都宮を拠点にWeb制作を行うMS WEBの制作方針、対応内容、仕事の進め方をご紹介します。',
  path: '/about',
});

export default function About() {
  return (
    <>
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold tracking-[0.18em] text-[#3F665C] uppercase">About MS WEB</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-tight text-[#23364B] sm:text-5xl lg:text-6xl">
            事業の魅力を整理し、<br className="hidden lg:block" />伝わるWebサイトにします。
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-9 text-slate-600">
            MS WEBは、栃木・宇都宮を拠点に活動するWeb制作サービスです。個人店・小規模事業者のホームページ、LP、WordPress制作・改修に対応しています。
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div className="mx-auto w-full max-w-sm">
            <div aria-hidden="true" className="flex aspect-square flex-col items-center justify-center rounded-[2rem] bg-[#23364B] px-8 text-center text-white">
              <p className="text-7xl font-extrabold tracking-[-0.06em]">MS</p>
              <div className="my-6 h-px w-20 bg-[#8FB1A6]" />
              <p className="text-sm font-bold tracking-[0.18em] text-[#DDE8E4]">WEB DESIGN &amp; DEVELOPMENT</p>
            </div>
            <div className="relative -mt-7 ml-5 rounded-2xl bg-[#527D70] p-5 text-white shadow-lg">
              <p className="text-sm font-bold text-[#DDE8E4]">活動名</p>
              <p className="mt-1 text-xl font-bold">MS WEB</p>
              <p className="mt-2 text-sm">栃木・宇都宮 / 全国オンライン対応</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-bold tracking-[0.18em] text-[#3F665C] uppercase">Message</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#23364B] sm:text-4xl">掲載内容の整理から、デザイン・コーディングまで。</h2>
            <div className="mt-7 space-y-5 leading-8 text-slate-600">
              <p>「何を載せればよいか分からない」「制作の依頼自体が初めて」という方にも、判断しやすい言葉でご説明することを大切にしています。</p>
              <p>Figmaを使った画面設計と、HTML・CSS・Next.jsなどを使った実装の両方に対応します。デザインとコーディングの担当を分けず、目的やご希望を一貫して制作物へ反映できることが強みです。</p>
              <p>見た目だけではなく、サービス内容、料金、問い合わせ方法など、お客様が知りたい情報へ迷わず進めるサイトを目指します。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-sm font-bold tracking-[0.18em] text-[#3F665C] uppercase">Approach</p>
              <h2 className="mt-4 text-3xl font-bold text-[#23364B] sm:text-4xl">制作で大切にしていること</h2>
            </div>
            <div className="divide-y divide-[#CAD4CF] border-y border-[#CAD4CF]">
              {[
                ['01', '目的から考える', '先に見た目を決めるのではなく、誰に何を伝え、どんな行動につなげたいかを確認します。'],
                ['02', '専門用語をそのままにしない', '制作側の都合ではなく、事業者の方が内容と費用を判断できる説明を心がけます。'],
                ['03', 'スマホを基準に確認する', 'お客様がスマートフォンで見ても読みやすく、操作しやすいページを作ります。'],
                ['04', '更新・運用も見据える', '公開後にどのように情報を更新するかも確認し、必要に応じてWordPressや保守をご案内します。'],
              ].map(([number, title, text]) => (
                <article key={number} className="grid gap-4 py-7 sm:grid-cols-[4rem_1fr]">
                  <p className="font-bold text-[#3F665C]">{number}</p>
                  <div><h3 className="text-xl font-bold text-[#23364B]">{title}</h3><p className="mt-3 leading-7 text-slate-600">{text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E4E8E3] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold tracking-[0.18em] text-[#3F665C] uppercase">Capabilities</p>
          <h2 className="mt-4 text-3xl font-bold text-[#23364B]">対応できること</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['情報設計・ワイヤー', '掲載内容とページの流れを整理します。'],
              ['Webデザイン', 'FigmaでPC・スマホの画面を設計します。'],
              ['コーディング', 'HTML・CSS・React・Next.jsで実装します。'],
              ['WordPress', '更新機能の導入や既存サイトの改修に対応します。'],
            ].map(([title, text]) => (
              <article key={title} className="rounded-2xl bg-white p-6"><h3 className="font-bold text-[#23364B]">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title="小さな相談から、お聞かせください。" />
    </>
  );
}
