
import type { Metadata } from "next";
// 作った部品を読み込む
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  // サイトのタイトル（ブラウザのタブに表示される名前）
  title: {
    template: '%s | My Portfolio', // ページごとのタイトルの後ろに付く定型文
    default: 'My Portfolio - Web Designer & Developer', // デフォルトのタイトル
  },
  // サイトの説明文（Google検索の結果に出る文章）
  description: "FigmaとNext.jsを専門とするWebデザイナーのポートフォリオサイトです。ビジネス課題を解決するデザインと実装を提供します。",
  
  // SNSでシェアされた時の設定 (OGP)
  openGraph: {
    title: 'My Portfolio - Web Designer',
    description: 'Webデザイナーのポートフォリオサイトです。',
    url: 'https://my-portfolio-nu-tan-69.vercel.app/', 
    siteName: 'My Portfolio',
    locale: 'ja_JP',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="flex flex-col min-h-screen">
        {/* 全ページ共通のヘッダー */}
        <Header />
        
        {/* ここ(children)に各ページの中身が入る */}
        <main className="flex-1">
          {children}
        </main>

        {/* 全ページ共通のフッター */}
        <Footer />
      </body>
    </html>
  );
}
