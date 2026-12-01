import type { Metadata } from 'next';
import Link from 'next/link';
import { createPageMetadata } from '../../lib/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'お問い合わせ',
  description: 'ホームページ、LP、WordPress制作・改修に関するご相談はこちらから。栃木・宇都宮を拠点に全国オンライン対応します。',
  path: '/contact',
});

export default function Contact() {
  return (
    <>
      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-bold tracking-[0.18em] text-[#3F665C] uppercase">Contact</p>
          <h1 className="mt-4 text-4xl font-extrabold text-[#23364B] sm:text-6xl">制作について相談する</h1>
          <p className="mt-7 max-w-3xl text-lg leading-9 text-slate-600">
            ホームページを作りたい、今のサイトを見直したい、まだ何を準備すればよいか分からない。どの段階でも、現在の状況をお聞かせください。
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[0.38fr_0.62fr]">
          <aside className="rounded-3xl bg-[#23364B] p-7 text-white lg:sticky lg:top-28 sm:p-9">
            <p className="text-sm font-bold tracking-[0.16em] text-[#BFD2CB] uppercase">Before you contact</p>
            <h2 className="mt-4 text-2xl font-bold">分かる範囲でご記入ください。</h2>
            <p className="mt-4 leading-8 text-slate-200">内容が決まっていない項目は「未定」のままで構いません。内容を確認のうえ返信します。</p>
            <div className="mt-8 border-t border-white/20 pt-7">
              <p className="text-sm font-bold text-[#BFD2CB]">ご相談いただける内容</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-100">
                <li>ホームページの新規制作</li>
                <li>既存サイトの改修・リニューアル</li>
                <li>LP制作</li>
                <li>WordPress制作・保守</li>
              </ul>
            </div>
            <p className="mt-8 text-xs leading-6 text-slate-300">お問い合わせにはGoogleフォームを利用しています。</p>
          </aside>

          <div>
            <div className="mb-6">
              <p className="text-sm font-bold tracking-[0.14em] text-[#3F665C] uppercase">MS WEB Contact Form</p>
              <h2 className="mt-2 text-2xl font-bold text-[#23364B]">MS WEBへのお問い合わせ</h2>
            </div>
            <div className="mb-6 rounded-2xl border border-[#D5DDD8] bg-[#F7F4ED] p-5 text-sm leading-7 text-slate-600">
              送信前に<Link href="/privacy" className="mx-1 font-bold text-[#3F665C] underline decoration-2 underline-offset-4">プライバシーポリシー</Link>をご確認ください。
            </div>
            <div className="mb-5 flex justify-end">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSecaFqjXGs0pI1eAEA0cbklvZ-2FC9ID2SaIP29Bx7QptHNuA/viewform?usp=header"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#3F665C] underline decoration-2 underline-offset-4 hover:text-[#23364B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527D70]"
              >
                フォームを別タブで開く <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="overflow-hidden rounded-3xl border border-[#D5DDD8] bg-white shadow-[0_18px_50px_rgba(35,54,75,0.08)]">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLSecaFqjXGs0pI1eAEA0cbklvZ-2FC9ID2SaIP29Bx7QptHNuA/viewform?embedded=true"
                title="MS WEB｜Web制作のお問い合わせ"
                width="100%"
                height="1600"
                loading="lazy"
                className="block h-[1600px] w-full border-0 sm:h-[1400px] xl:h-[1320px]"
              >
                読み込んでいます…
              </iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
