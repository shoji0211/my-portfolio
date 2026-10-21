import Link from 'next/link';

export default function Header() {
  const navigation = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/works', label: 'Works' },
    { href: '/price', label: 'Price' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between bg-white p-4 shadow-sm sm:p-6">
      <h1 className="shrink-0 text-xl font-bold text-slate-800">
        <Link href="/">My Portfolio</Link>
      </h1>

      <nav aria-label="メインナビゲーション" className="hidden gap-6 sm:flex">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-slate-600 transition hover:text-blue-600"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <details className="group relative sm:hidden">
        <summary
          className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden"
          aria-label="ナビゲーションメニュー"
        >
          <svg
            aria-hidden="true"
            className="h-6 w-6 group-open:hidden"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg
            aria-hidden="true"
            className="hidden h-6 w-6 group-open:block"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18 18 6M6 6l12 12" />
          </svg>
        </summary>

        <nav
          aria-label="モバイルナビゲーション"
          className="absolute right-0 top-full mt-3 flex w-44 flex-col overflow-hidden rounded-xl border border-slate-100 bg-white py-2 shadow-xl"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-5 py-3 text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </details>
    </header>
  );
}
