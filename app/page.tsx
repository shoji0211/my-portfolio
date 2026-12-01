import Image from 'next/image';
import Link from 'next/link';
import CtaSection from '../components/CtaSection';
import SectionHeading from '../components/SectionHeading';
import { featuredWorks } from '../data/works';

const services = [
  {
    number: '01',
    title: 'ホームページ制作',
    forWhom: 'お店や事業の案内を、ひとつの場所に分かりやすくまとめたい方へ。',
    scope: '情報整理、デザイン、スマホ対応、コーディング、お問い合わせフォーム設置まで対応します。',
    benefit: 'サービス内容や強み、相談方法を、お客様に迷わず伝えられるサイトを目指します。',
  },
  {
    number: '02',
    title: 'LP制作',
    forWhom: '商品・サービス・キャンペーンを、1ページでしっかり紹介したい方へ。',
    scope: 'ページ構成、ワイヤーフレーム、デザイン、コーディング、スマホ対応まで一貫して制作します。',
    benefit: '伝えたい内容を順序立て、読み手が次の行動を選びやすいページに整えます。',
  },
  {
    number: '03',
    title: 'WordPress制作・改修',
    forWhom: 'お知らせやブログを自分で更新したい方、既存サイトを見直したい方へ。',
    scope: 'WordPress導入、更新機能の整備、既存ページのデザイン・表示調整に対応します。',
    benefit: '公開後も情報を更新しやすく、日々の運用に合わせたサイトを目指します。',
  },
];

const steps = [
  ['01', 'お問い合わせ', 'フォームから、現在のお悩みや作りたいものをお知らせください。'],
  ['02', 'ヒアリング', '目的、必要なページ、ご希望の雰囲気などをオンラインで伺います。'],
  ['03', 'ご提案・お見積もり', '伺った内容をもとに、制作範囲と費用をご案内します。'],
  ['04', 'デザイン・制作', '内容を確認いただきながら、デザインとコーディングを進めます。'],
  ['05', '確認・公開', '最終確認後に公開します。公開後の保守もご相談いただけます。'],
];

const faqs = [
  ['まだ内容がまとまっていなくても相談できますか？', 'はい。現在のお悩みや、サイトで伝えたいことを伺いながら、必要な内容を一緒に整理します。'],
  ['宇都宮以外からも依頼できますか？', 'はい。栃木・宇都宮を拠点としていますが、打ち合わせはオンラインで全国に対応します。'],
  ['文章や写真がそろっていなくても大丈夫ですか？', '準備状況を確認したうえで、必要な素材と進め方をご案内します。素材制作や撮影の対応範囲は、内容に応じてご相談となります。'],
  ['表示されている料金だけで制作できますか？', '掲載料金は税込の開始価格です。ページ数や機能、素材の準備状況などを確認し、制作前に個別のお見積もりをご案内します。'],
  ['公開後の更新や保守も相談できますか？', 'はい。保守・更新代行の対応内容と料金は個別にご相談ください。公開後の修正は、内容を確認したうえで個別にお見積もりします。'],
  ['WordPress標準対応には何が含まれますか？', '基本的なサイト構築を指します。WordPress利用時のお知らせ更新機能は、スタンダードプランとプレミアムプランの標準対応です。特殊な機能や大規模なカスタマイズは別途お見積もりします。'],
  ['基本SEO内部対策で検索順位は保証されますか？', 'いいえ。タイトル、メタ情報、見出し構造などの基本的な内部対策を行いますが、検索順位は保証していません。'],
  ['GA4の設定に必要なものはありますか？', 'お客様のGoogleアカウントと、設定に必要な権限をご用意いただきます。ライトプランは別途相談、スタンダードプランとプレミアムプランは初期設定を標準対応としています。'],
];

export default function Home() {
  return (
    <>
      <section className="px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-12 xl:gap-16">
          <div className="lg:pr-4 xl:pr-6">
            <p className="mb-5 inline-flex rounded-full border border-[#C7D4CF] bg-white px-4 py-2 text-sm font-bold text-[#3F665C]">
              栃木・宇都宮を拠点に、全国オンライン対応
            </p>
            <h1 className="text-[clamp(1.625rem,7.4vw,2.375rem)] font-bold leading-[1.24] tracking-[-0.025em] text-[#23364B] lg:text-[clamp(2.25rem,3.5vw,3.125rem)]">
              お店や事業の魅力を、<br />
              <span className="text-[#3F665C]">伝わる</span>ホームページに。
            </h1>
            <p className="mt-6 max-w-[29rem] text-base leading-8 text-slate-600 sm:text-lg">
              個人店・小規模事業者のホームページ・LP・WordPress制作に対応。デザインからコーディングまで、一貫してお手伝いします。
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/works" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#527D70] px-7 py-3 font-bold text-white transition hover:bg-[#3F665C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527D70]">
                制作実績を見る
              </Link>
              <Link href="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#23364B] px-7 py-3 font-bold text-[#23364B] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#23364B]">
                制作について相談する
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-[#23364B]">
              <li>ホームページ</li><li>LP</li><li>WordPress</li><li>スマホ対応</li>
            </ul>
          </div>
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[#E4E8E3] shadow-[0_24px_60px_rgba(35,54,75,0.14)]">
              <Image src="/hero-workspace.webp" alt="デザインとコーディングを行うWeb制作の作業環境" fill priority sizes="(max-width: 1023px) 100vw, 48vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 left-5 max-w-[17rem] rounded-2xl bg-white p-5 shadow-xl sm:left-8">
              <p className="text-sm font-bold text-[#3F665C]">DESIGN + CODING</p>
              <p className="mt-2 font-bold leading-6 text-[#23364B]">窓口を分けず、企画から実装まで一貫して対応します。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Common concerns" title="Webのことで、こんなお悩みはありませんか？" />
          <div className="divide-y divide-[#D9E0DC] border-y border-[#D9E0DC]">
            {[
              'ホームページが古く、今のお店やサービスの魅力が伝わっていない',
              'SNSだけでは、料金やサービス内容を十分に説明しきれない',
              '何を載せればよいか、どこから準備すればよいか分からない',
              '制作会社に相談するほど内容が固まっておらず、専門用語にも不安がある',
            ].map((item, index) => (
              <div key={item} className="grid grid-cols-[auto_1fr] gap-5 py-6">
                <span className="font-bold text-[#3F665C]">0{index + 1}</span>
                <p className="font-bold leading-7 text-[#23364B]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Why MS WEB" title="ご相談からデザイン・公開準備まで、ひとつの窓口で対応します。" description="専門用語を並べるのではなく、事業者の方が判断しやすい言葉で、必要なものを一緒に整理します。" />
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {[
              ['01', 'デザインから実装まで一貫対応', '見た目を作るだけでなく、スマートフォンで閲覧できるWebサイトとして形にするところまで対応します。'],
              ['02', '小規模事業に合う情報整理', '限られた予算や素材の中で、何を優先して伝えるかを整理し、必要なページをご提案します。'],
              ['03', '地域密着＋全国オンライン', '栃木・宇都宮を拠点にしながら、オンラインの打ち合わせで全国からご相談いただけます。'],
            ].map(([number, title, text]) => (
              <article key={number} className="border-t-2 border-[#527D70] pt-6">
                <p className="text-sm font-bold text-[#3F665C]">{number}</p>
                <h3 className="mt-5 text-xl font-bold text-[#23364B]">{title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 bg-[#23364B] px-5 py-20 text-white sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-bold tracking-[0.18em] text-[#BFD2CB] uppercase">Services</p>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">ホームページ・LP・WordPressの3つに対応しています。</h2>
          </div>
          <div className="mt-14 divide-y divide-white/20 border-y border-white/20">
            {services.map((service) => (
              <article key={service.number} className="grid gap-6 py-10 lg:grid-cols-[0.15fr_0.45fr_1fr] lg:gap-10">
                <p className="font-bold text-[#BFD2CB]">{service.number}</p>
                <div><h3 className="text-2xl font-bold">{service.title}</h3><p className="mt-3 leading-7 text-slate-300">{service.forWhom}</p></div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><p className="text-sm font-bold text-[#BFD2CB]">対応内容</p><p className="mt-2 leading-7 text-slate-200">{service.scope}</p></div>
                  <div><p className="text-sm font-bold text-[#BFD2CB]">得られること</p><p className="mt-2 leading-7 text-slate-200">{service.benefit}</p></div>
                </div>
              </article>
            ))}
          </div>
          <Link href="/price" className="mt-9 inline-flex font-bold text-white underline decoration-[#8FB1A6] decoration-2 underline-offset-8 hover:text-[#BFD2CB]">料金の目安を見る →</Link>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Selected works" title="デザインから実装まで担当した自主制作" description="実案件ではなく、想定した事業・お客様に合わせて企画した自主制作です。" />
            <Link href="/works" className="shrink-0 font-bold text-[#3F665C] underline decoration-2 underline-offset-8 hover:text-[#3F665C]">制作実績を見る →</Link>
          </div>
          <div className="mt-14 space-y-20">
            {featuredWorks.map((work, index) => (
              <article key={work.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <div className={`relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-[#E4E8E3] ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Image src={work.image!} alt={`${work.title}の画面イメージ`} fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#3F665C]">{work.category}</p>
                  <h3 className="mt-3 text-3xl font-bold text-[#23364B]">{work.title}</h3>
                  <p className="mt-5 leading-8 text-slate-600">{work.summary}</p>
                  <dl className="mt-7 grid gap-4 text-sm sm:grid-cols-2">
                    <div><dt className="font-bold text-[#23364B]">担当範囲</dt><dd className="mt-1 leading-6 text-slate-600">{work.role}</dd></div>
                    <div><dt className="font-bold text-[#23364B]">使用技術</dt><dd className="mt-1 leading-6 text-slate-600">{work.technologies.join(' / ')}</dd></div>
                  </dl>
                  <Link href={`/works#${work.id}`} className="mt-7 inline-flex rounded-full border border-[#23364B] px-6 py-3 font-bold text-[#23364B] hover:bg-[#F7F4ED]">詳しい制作内容を見る</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Process" title="ご相談から公開までの流れ" description="内容が固まっていない段階でも、最初のヒアリングで必要なことを整理します。" />
          <ol className="mt-14 grid gap-0 border-t border-[#C9D2CD] md:grid-cols-5 md:border-l">
            {steps.map(([number, title, text]) => (
              <li key={number} className="border-b border-[#C9D2CD] py-7 md:border-r md:px-5">
                <p className="text-sm font-bold text-[#3F665C]">STEP {number}</p>
                <h3 className="mt-3 font-bold text-[#23364B]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Price guide" title="制作料金の目安" description="制作料金は税込の開始価格です。ページ数は標準的な構成の目安で、内容と必要な機能を確認して個別のお見積もりをご案内します。" />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {[
              ['ライトプラン', '小規模店舗・個人事業者向け', '50,000', ['基本1ページ', 'HTML/CSS・Next.jsなど', 'スマホ・タブレット対応', '基本SEO内部対策・お問い合わせフォーム']],
              ['スタンダードプラン', '小規模な事業サイト', '150,000', ['トップ＋下層5ページ程度', 'WordPress標準対応', 'お知らせ更新機能（WordPress利用時）', '基本SEO内部対策・フォーム・GA4初期設定']],
              ['プレミアムプラン', '更新機能を含む本格的なサイト', '300,000', ['7〜10ページ程度', 'WordPress標準対応', '基本的なカスタム投稿機能を1種類', '基本SEO内部対策・フォーム・GA4初期設定']],
            ].map(([name, audience, price, items]) => (
              <article key={name as string} className="rounded-3xl border border-[#D5DDD8] bg-[#F7F4ED] p-7">
                <p className="text-sm font-bold text-[#3F665C]">{audience as string}</p>
                <h3 className="mt-3 text-xl font-bold text-[#23364B]">{name as string}</h3>
                <p className="mt-6 text-sm text-slate-600"><span className="text-4xl font-extrabold text-[#23364B]">¥{price as string}</span>〜<br />税込</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-600">{(items as string[]).map((item) => <li key={item} className="flex gap-2"><span className="text-[#3F665C]">✓</span>{item}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-[#E4E8E3] p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-7 text-[#23364B]">追加ページや原稿・写真、保守・更新代行、公開後の修正は個別にご案内します。納期と制作中の修正回数は、お見積もり時にお伝えします。</p>
            <Link href="/price" className="shrink-0 font-bold text-[#3F665C] underline decoration-2 underline-offset-8">料金の詳細を見る</Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <SectionHeading eyebrow="FAQ" title="よくあるご質問" />
          <div className="divide-y divide-[#CDD6D1] border-y border-[#CDD6D1]">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group py-5">
                <summary className="flex cursor-pointer items-start justify-between gap-5 font-bold text-[#23364B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527D70]">
                  <span>{question}</span><span aria-hidden="true" className="text-xl text-[#3F665C] group-open:rotate-45">＋</span>
                </summary>
                <p className="max-w-2xl pt-4 leading-8 text-slate-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
