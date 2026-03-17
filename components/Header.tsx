import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex justify-between items-center p-6 bg-white shadow-sm sticky top-0 z-50">
      <h1 className="text-xl font-bold text-slate-800">
        <Link href="/">My Portfolio</Link>
      </h1>
      <nav className="flex gap-4 sm:gap-6">
        <Link href="/" className="text-slate-600 hover:text-blue-600 transition">
          Home
        </Link>
        <Link href="/about" className="text-slate-600 hover:text-blue-600 transition">
          About
        </Link>
        <Link href="/works" className="text-slate-600 hover:text-blue-600 transition">
          Works
        </Link>
        <Link href="/price" className="text-slate-600 hover:text-blue-600 transition">
          Price
        </Link>
        <Link href="/contact" className="text-slate-600 hover:text-blue-600 transition">
          Contact
        </Link>
      </nav>
    </header>
  );
}