import type { Metadata } from 'next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { siteUrl } from '../lib/site-url';
import './globals.css';

export const metadata: Metadata = {
  ...(siteUrl
    ? { metadataBase: new URL(siteUrl), alternates: { canonical: '/' } }
    : { robots: { index: false, follow: false } }),
  title: {
    template: '%s | MS WEB',
    default: 'MS WEB｜個人店・小規模事業者のWeb制作',
  },
  description:
    '栃木・宇都宮を拠点に、個人店・小規模事業者のホームページ・LP・WordPress制作に対応。全国オンラインでご相談いただけます。',
  openGraph: {
    title: 'MS WEB｜個人店・小規模事業者のWeb制作',
    description:
      'ホームページ・LP・WordPressを、デザインからコーディングまで一貫してお手伝いします。',
    siteName: 'MS WEB',
    locale: 'ja_JP',
    type: 'website',
    ...(siteUrl && { url: siteUrl, images: [
      {
        url: '/hero-workspace.webp',
        width: 1800,
        height: 982,
        alt: 'Web制作の作業環境',
      },
    ] }),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MS WEB｜個人店・小規模事業者のWeb制作',
    description: '栃木・宇都宮を拠点に、全国オンラインでWeb制作に対応します。',
    ...(siteUrl && { images: ['/hero-workspace.webp'] }),
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'MS WEB',
  ...(siteUrl && { url: siteUrl }),
  description:
    '個人店・小規模事業者向けのホームページ制作、LP制作、WordPress制作・改修サービス。',
  areaServed: ['栃木県', '日本'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: '宇都宮市',
    addressRegion: '栃木県',
    addressCountry: 'JP',
  },
  serviceType: ['ホームページ制作', 'LP制作', 'WordPress制作・改修'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-[#23364B] px-4 py-3 font-bold text-white transition focus:translate-y-0"
        >
          本文へ移動
        </a>
        <Header />
        <main id="main-content" className="flex-1">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
