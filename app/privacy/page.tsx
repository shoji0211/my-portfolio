import type { Metadata } from 'next';
import Link from 'next/link';
import { createPageMetadata } from '../../lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'プライバシーポリシー',
  description: 'MS WEBにおける個人情報の取得、利用、管理、保存および開示等の請求手続についてご案内します。',
  path: '/privacy',
});

const policies = [
  {
    title: '1. 管理主体',
    paragraphs: [
      '本方針における個人情報の管理主体は、個人事業としてWeb制作サービスを提供するMS WEBです。取得した個人情報は、事業主本人のみが管理・閲覧します。',
    ],
  },
  {
    title: '2. 取得する情報',
    paragraphs: [
      'お問い合わせフォームを通じて、お名前、メールアドレス、ご相談の種類、お問い合わせ内容、現在のホームページURL（入力された場合）を取得します。',
    ],
  },
  {
    title: '3. 取得方法と保存先',
    paragraphs: [
      '個人情報は、Googleフォームを通じて取得し、Googleフォームおよび連携するGoogleスプレッドシートに保存します。Googleフォームの利用時には、Googleの利用規約およびプライバシーポリシーも適用されます。',
    ],
  },
  {
    title: '4. 利用目的',
    paragraphs: [
      '取得した個人情報は、お問い合わせへの回答、ご相談内容の確認、お見積もりの作成、制作または改修に関する連絡、およびこれらに付随する対応のために利用します。',
      '上記の目的を超えて利用する必要が生じた場合は、あらかじめご本人の同意を得ます。ただし、法令に基づく場合を除きます。',
    ],
  },
  {
    title: '5. 情報の管理',
    paragraphs: [
      '取得した個人情報は事業主本人のみが取り扱います。Googleフォームおよび連携Googleスプレッドシートの共有権限は事業主本人のみに設定し、一般公開しません。',
      '不正アクセス、漏えい、紛失、改ざん等を防ぐため、必要かつ適切なアクセス制限と管理に努めます。',
    ],
  },
  {
    title: '6. 保存期間と削除',
    paragraphs: [
      '取得した個人情報は、最終対応日から原則1年間保存します。継続して保管する必要がないものは、保存期間内であっても削除します。法令上保存が必要な情報については、該当する法令に定められた期間、別途適切に取り扱います。',
    ],
  },
  {
    title: '7. 第三者への提供',
    paragraphs: [
      '法令に基づく場合を除き、ご本人の同意なく個人情報を第三者へ提供しません。ただし、Googleフォームなど、サービス提供に必要な外部サービスを利用する場合があります。',
    ],
  },
  {
    title: '8. 開示・訂正・削除等の請求',
    paragraphs: [
      'ご本人の個人情報について、開示、訂正、利用停止または削除を希望される場合は、下記の公開問い合わせ先（antons.s.13@gmail.com）へ、対象となる情報とご希望の内容をお知らせください。事業主本人が受け付け、対応します。',
      '本人確認は、登録されたメールアドレスおよび過去のお問い合わせ内容との照合により行います。確認に不足がある場合は追加情報をお伺いすることがありますが、本人確認に必要な範囲を超える個人情報は求めません。',
      '依頼内容を確認後、法令に従い遅滞なく対応します。削除する場合は、Googleフォームおよび連携Googleスプレッドシートの該当データを対象とします。法令上対応できない場合は、その理由を適切に説明します。',
      '対応履歴として、受付日、依頼内容、対応内容および完了日を記録します。',
    ],
  },
  {
    title: '9. 事業主の氏名・住所に関するお問い合わせ',
    paragraphs: [
      '個人事業主の正式氏名および住所等は、本ページには掲載していません。ご本人から開示の求めがあった場合は、法令上必要な範囲で、確認のうえ遅滞なく回答します。下記の公開問い合わせ先へご連絡ください。',
    ],
  },
  {
    title: '10. 方針の見直し',
    paragraphs: [
      'サービス内容や法令の変更に応じて、本方針を見直す場合があります。変更後の内容は、本ページに掲載した時点から適用します。',
    ],
  },
];

export default function Privacy() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-bold tracking-[0.18em] text-[#3F665C] uppercase">Privacy policy</p>
        <h1 className="mt-4 text-4xl font-extrabold text-[#23364B] sm:text-5xl">プライバシーポリシー</h1>
        <p className="mt-7 leading-8 text-slate-600">
          MS WEBは、お問い合わせを通じて取得する個人情報を、以下の方針に基づいて取り扱います。
        </p>
        <div className="mt-10 space-y-10">
          {policies.map(({ title, paragraphs }) => (
            <section key={title}>
              <h2 className="text-xl font-bold text-[#23364B]">{title}</h2>
              <div className="mt-4 space-y-3">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph} className="leading-8 text-slate-600">{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <section className="mt-12 rounded-2xl border border-[#D5DDD8] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#23364B]">公開問い合わせ先</h2>
          <dl className="mt-5 grid gap-4 text-slate-600 sm:grid-cols-[8rem_1fr]">
            <dt className="font-bold text-[#23364B]">屋号</dt>
            <dd>MS WEB</dd>
            <dt className="font-bold text-[#23364B]">事業形態</dt>
            <dd>個人事業</dd>
            <dt className="font-bold text-[#23364B]">メールアドレス</dt>
            <dd>
              <a href="mailto:antons.s.13@gmail.com" className="font-bold text-[#3F665C] underline decoration-2 underline-offset-4">
                antons.s.13@gmail.com
              </a>
            </dd>
          </dl>
        </section>
        <div className="mt-14 border-t border-[#CBD5D0] pt-8">
          <p className="mb-4 text-sm text-slate-600">制定日：<time dateTime="2026-12-02">2026年12月2日</time></p>
          <Link href="/contact" className="font-bold text-[#3F665C] underline decoration-2 underline-offset-8">お問い合わせページへ戻る</Link>
        </div>
      </div>
    </section>
  );
}
