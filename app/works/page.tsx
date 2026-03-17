import Link from 'next/link';
import Image from 'next/image';

// 型定義（TypeScriptのエラーを防ぐため）
type Work = {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  demoUrl?: string; // ? は「無くてもOK」という意味
};

export default function Works() {
  const works: Work[] = [
    
    {
      id: 5,
      title: "コスメブランド『ミヤスキン』LP",
      category: "Landing Page / Web Design",
      description: "100%ナチュラル成分を訴求したスキンケア商品のランディングページ。「肌悩みゼロへ」というキャッチコピーを中心に、清潔感と信頼感のあるデザインで構成。CV（購入）への導線を意識したレイアウトです。",
      image: "/cosme-lp.jpg", // ※注意: publicフォルダにこの名前で画像を入れる必要があります
      demoUrl: "/cosme-lp/index.html",
    },
    {
      id: 0,
      title: "My Portfolio (当サイト)",
      category: "Next.js / Tailwind CSS",
      description: "私自身のポートフォリオサイトです。Next.js (App Router) を使用し、高速なページ遷移とSEOを意識した設計を行いました。お問い合わせフォームも実装済みです。",
      image: "/portfolio-capture.jpg",
      demoUrl:"https://my-portfolio-nu-tan-69.vercel.app/",
    },
    {
      id: 1,
      title: "フィットネスLPデザイン",
      category: "Web Design / Web Design",
      description: "初心者向けフィットネスジムのランディングページデザインで元気なイメージを表現しました。Figmaでワイヤーフレームからデザインカンプまで制作。",
      image: "/fitness-lp.jpg",
      demoUrl: "/fitness-lp/index.html",
    },
    {
      id: 2,
      title: "IT企業コーポレートサイト",
      category: "UI Design",
      description: "信頼感を表現するため、青を基調としたシンプルで洗練されたデザインを提案。Figmaでプロトタイプを作成。",
      image: "https://placehold.co/600x400/0070f3/white?text=IT+Corporate+Site",
    },
    {
      id: 3,
      title: "カフェ キャンペーンLP",
      category: "Landing Page",
      description: "季節限定メニューのLP制作。シズル感のある写真を大きく配置し、来店意欲を掻き立てる構成にしました。",
      image: "https://placehold.co/600x400/f59e0b/white?text=Cafe+Campaign+LP",
    },
    {
      id: 4,
      title: "個人ブログテーマ開発",
      category: "WordPress",
      description: "読みやすさを追求したミニマルなブログテーマ。SEO対策と高速化施策を実装済み。",
      image: "https://placehold.co/600x400/10b981/white?text=Blog+Theme+Dev",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-10">
      
      <div className="mb-10">
        <Link href="/" className="text-blue-600 hover:underline font-bold">
          ← トップへ戻る
        </Link>
      </div>

      <h1 className="text-4xl font-bold text-slate-900 mb-10 text-center">
        Works
        <span className="block text-base font-normal text-slate-500 mt-2">制作実績一覧</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {works.map((work) => (
          <div key={work.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition group relative">
            
            {/* 画像エリア */}
            <div className="relative h-64 w-full bg-gray-200">
              <Image
                src={work.image}
                alt={work.title}
                fill
                className="object-cover group-hover:scale-105 transition duration-500"
              />
            </div>

            <div className="p-6 pb-16"> {/* pb-16: ボタンのために下余白を確保 */}
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                {work.category}
              </p>
              <h2 className="text-2xl font-bold text-slate-800 mb-3">
                {work.title}
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm">
                {work.description}
              </p>

              {/* ★ demoUrl がある時だけボタンを表示する */}
              {work.demoUrl && (
                <div className="absolute bottom-6 right-6">
                  <a 
                    href={work.demoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-blue-600 transition shadow-lg"
                  >
                    実際のサイトを見る ➜
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

    </main>
  );
}