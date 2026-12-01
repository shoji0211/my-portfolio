import type { Metadata } from 'next';
import CtaSection from '../../components/CtaSection';
import { createPageMetadata } from '../../lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: '料金の目安',
  description: 'ホームページ、LP、WordPress制作の料金目安と、公開後の保守・更新に関するご相談方法をご案内します。',
  path: '/price',
});

const productionPlans = [
  {
    name: 'ライトプラン',
    label: '1ページの小規模サイト',
    price: '50,000',
    forWhom: '小規模店舗や個人事業者向け。必要な情報を、基本1ページにまとめたい方',
    standardItems: [
      '基本1ページ',
      'HTML/CSS・Next.jsなどで制作',
      'スマホ・タブレット対応',
      '基本SEO内部対策',
      'お問い合わせフォーム（Googleフォームなど）',
    ],
    estimateItems: [
      'WordPress・追加ページ・カスタム投稿機能',
      'GA4初期設定・お知らせ更新機能',
      '原稿作成・写真撮影・保守・更新代行',
    ],
  },
  {
    name: 'スタンダードプラン',
    label: '小規模サイト',
    price: '150,000',
    forWhom: '事業案内やサービス、問い合わせを複数ページで伝えたい方',
    standardItems: [
      'トップ＋下層5ページ程度（合計約6ページ）',
      'WordPress標準対応（案件によりHTML/CSS・Next.jsなども選択可能）',
      'スマホ・タブレット対応',
      '基本SEO内部対策',
      'お問い合わせフォーム',
      'お知らせ更新機能（WordPress利用時）',
      'GA4初期設定',
    ],
    estimateItems: [
      'カスタム投稿機能・追加ページ',
      '原稿作成・写真撮影・保守・更新代行',
    ],
    note: 'WordPress標準対応は基本的なサイト構築です。特殊な機能や大規模なカスタマイズは別途お見積もりします。',
  },
  {
    name: 'プレミアムプラン',
    label: '本格的なWebサイト',
    price: '300,000',
    forWhom: '独自のデザインや更新機能を含むサイトを検討している方',
    standardItems: [
      '7〜10ページ程度',
      'WordPress標準対応（案件によりHTML/CSS・Next.jsなども選択可能）',
      'スマホ・タブレット対応',
      '基本SEO内部対策',
      'お問い合わせフォーム',
      'お知らせ更新機能（WordPress利用時）',
      'GA4初期設定',
      '基本的なカスタム投稿機能を1種類',
    ],
    estimateItems: [
      '追加ページ・原稿作成・写真撮影',
      '保守・更新代行',
      '複雑な検索・絞り込み、高度な連携、追加の投稿種類',
    ],
    note: 'カスタム投稿機能は、施工事例・制作実績・採用情報などから案件に合わせて1種類を選び、投稿の追加・編集・削除、一覧・詳細ページへの表示に対応します。WordPress以外で同等の更新機能が必要な場合は、実装方式と費用を個別に確認します。',
  },
];

export default function Price() {
  return (
    <>
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold tracking-[0.18em] text-[#3F665C] uppercase">Price</p>
          <h1 className="mt-4 text-4xl font-extrabold text-[#23364B] sm:text-6xl">料金の目安</h1>
          <p className="mt-7 max-w-3xl text-lg leading-9 text-slate-600">
            制作料金は税込の開始価格です。ページ数は標準的な構成の目安で、内容や必要な機能、工数に合わせて個別にお見積もりします。
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-[0.18em] text-[#3F665C] uppercase">Website production</p>
            <h2 className="mt-4 text-3xl font-bold text-[#23364B] sm:text-4xl">Webサイト制作</h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {productionPlans.map((plan, index) => (
              <article key={plan.name} className={`rounded-3xl border p-7 sm:p-8 ${index === 1 ? 'border-[#527D70] bg-[#F1F5F2]' : 'border-[#D5DDD8] bg-white'}`}>
                <p className="text-sm font-bold text-[#3F665C]">{plan.label}</p>
                <h3 className="mt-3 text-2xl font-bold text-[#23364B]">{plan.name}</h3>
                <p className="mt-3 min-h-14 text-sm leading-7 text-slate-600">{plan.forWhom}</p>
                <p className="mt-7 text-sm text-slate-600"><span className="text-4xl font-extrabold tracking-tight text-[#23364B]">¥{plan.price}</span>〜<br />税込</p>
                <div className="my-7 h-px bg-[#D5DDD8]" />
                <p className="text-sm font-bold text-[#23364B]">標準対応</p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                  {plan.standardItems.map((item) => <li key={item} className="flex gap-3"><span className="text-[#3F665C]">✓</span>{item}</li>)}
                </ul>
                <p className="mt-7 text-sm font-bold text-[#23364B]">個別相談・別途見積もり</p>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
                  {plan.estimateItems.map((item) => <li key={item} className="flex gap-3"><span className="text-[#3F665C]">・</span>{item}</li>)}
                </ul>
                {plan.note && <p className="mt-6 border-t border-[#D5DDD8] pt-5 text-xs leading-6 text-slate-500">{plan.note}</p>}
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-[#F7F4ED] p-7 sm:p-9">
            <h3 className="text-xl font-bold text-[#23364B]">お見積もり前に確認すること</h3>
            <div className="mt-6 grid gap-6 text-sm leading-7 text-slate-600 md:grid-cols-2">
              <div><p className="font-bold text-[#23364B]">納期・修正回数</p><p className="mt-1">現時点では一律の期間や回数を確約していません。内容とスケジュールを確認し、お見積もり時にご案内します。</p></div>
              <div><p className="font-bold text-[#23364B]">ページ数・追加費用</p><p className="mt-1">ページ数は目安です。ページ追加、独自機能など、標準範囲を超える作業は内容と工数に応じてお見積もりします。</p></div>
              <div><p className="font-bold text-[#23364B]">原稿・写真・素材</p><p className="mt-1">原稿作成、写真撮影、素材制作は別途お見積もりします。素材の準備状況はヒアリングで確認します。</p></div>
              <div><p className="font-bold text-[#23364B]">外部サービス費用</p><p className="mt-1">ドメイン、サーバー、有料ツールなどの実費が必要な場合は、制作費とは分けてご案内します。</p></div>
              <div><p className="font-bold text-[#23364B]">基本SEO内部対策</p><p className="mt-1">タイトル、メタ情報、見出し構造などを整えます。検索順位を保証するものではありません。</p></div>
              <div><p className="font-bold text-[#23364B]">GA4初期設定</p><p className="mt-1">お客様によるGoogleアカウントの準備と、設定に必要な権限の付与を前提とします。</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm font-bold tracking-[0.18em] text-[#3F665C] uppercase">Maintenance</p>
              <h2 className="mt-4 text-3xl font-bold text-[#23364B] sm:text-4xl">保守・運用管理</h2>
              <p className="mt-5 leading-8 text-slate-600">公開後の保守や更新代行もご相談いただけます。対応内容・料金は、サイトの構成やご希望を確認して個別にご案内します。</p>
            </div>
            <div className="space-y-5">
              <article className="rounded-3xl border border-[#D5DDD8] bg-white p-7 sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><h3 className="text-xl font-bold text-[#23364B]">保守についてのご相談</h3><p className="mt-3 max-w-2xl leading-7 text-slate-600">サイトの構成や利用環境を確認し、必要な保守内容を整理します。対応範囲と料金は個別にご相談ください。</p></div><p className="shrink-0 text-xl font-extrabold text-[#3F665C]">個別にご相談</p></div>
              </article>
              <article className="rounded-3xl border border-[#527D70] bg-[#F1F5F2] p-7 sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><h3 className="text-xl font-bold text-[#23364B]">公開後の修正・更新代行</h3><p className="mt-3 max-w-2xl leading-7 text-slate-600">テキストや画像の差し替えなど、公開後の修正は内容を確認したうえで個別にお見積もりします。</p></div><p className="shrink-0 text-xl font-extrabold text-[#3F665C]">個別見積もり</p></div>
              </article>
              <p className="text-sm leading-7 text-slate-500">ドメイン・サーバー、有料ツールなどの実費が必要な場合は、対応内容とあわせて事前にご案内します。</p>
            </div>
          </div>
        </div>
      </section>

      <CtaSection title="ご予算と目的に合う進め方を、一緒に整理します。" />
    </>
  );
}
