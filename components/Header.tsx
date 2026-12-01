import Link from 'next/link';

const navigation = [
  { href: '/#services', label: 'サービス' },
  { href: '/works', label: '制作実績' },
  { href: '/price', label: '料金' },
  { href: '/about', label: 'MS WEBについて' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E8E3] bg-[#F7F4ED]/95 px-5 py-3 backdrop-blur sm:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
        <Link href="/" className="shrink-0 text-[#23364B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527D70]">
          <span className="block text-xl font-extrabold tracking-[0.12em]">MS WEB</span>
          <span className="hidden text-[11px] font-medium text-slate-600 lg:block">個人店・小規模事業者のWeb制作</span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <nav aria-label="メインナビゲーション" className="flex items-center gap-7">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-bold text-[#23364B] transition hover:text-[#3F665C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527D70]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/contact"
            className="rounded-full bg-[#527D70] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#3F665C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527D70]"
          >
            相談する
          </Link>
        </div>

        <details className="group relative md:hidden">
          <summary
            aria-label="ナビゲーションメニュー"
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-[#CED7D2] bg-white text-[#23364B] transition hover:bg-[#E4E8E3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527D70] [&::-webkit-details-marker]:hidden"
          >
            <svg aria-hidden="true" className="h-5 w-5 group-open:hidden" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <svg aria-hidden="true" className="hidden h-5 w-5 group-open:block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18 18 6M6 6l12 12" />
            </svg>
          </summary>
          <nav
            aria-label="モバイルナビゲーション"
            className="absolute right-0 top-full mt-3 flex w-64 flex-col overflow-hidden rounded-2xl border border-[#E4E8E3] bg-white p-2 shadow-xl"
          >
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl px-4 py-3 font-bold text-[#23364B] hover:bg-[#F7F4ED]">
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="mt-1 rounded-xl bg-[#527D70] px-4 py-3 text-center font-bold text-white">
              制作について相談する
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
