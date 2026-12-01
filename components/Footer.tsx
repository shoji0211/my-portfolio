import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-[#D5DDD8] bg-[#F7F4ED] px-5 py-12 text-[#23364B] sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="text-xl font-extrabold tracking-[0.12em]">MS WEB</p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
            栃木・宇都宮を拠点に、個人店・小規模事業者のWeb制作をお手伝いします。全国オンライン対応。
          </p>
        </div>
        <nav aria-label="フッターナビゲーション" className="grid content-start gap-3 text-sm font-bold">
          <Link href="/#services" className="hover:text-[#3F665C]">サービス</Link>
          <Link href="/works" className="hover:text-[#3F665C]">制作実績</Link>
          <Link href="/price" className="hover:text-[#3F665C]">料金</Link>
          <Link href="/about" className="hover:text-[#3F665C]">MS WEBについて</Link>
        </nav>
        <div className="grid content-start gap-3 text-sm">
          <Link href="/contact" className="font-bold text-[#3F665C] hover:text-[#3F665C]">制作について相談する</Link>
          <Link href="/privacy" className="text-slate-600 hover:text-[#23364B]">プライバシーポリシー</Link>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-[#D5DDD8] pt-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
        <p>&copy; {new Date().getFullYear()} MS WEB</p>
        <p>栃木・宇都宮 / 全国オンライン対応</p>
      </div>
    </footer>
  );
}
