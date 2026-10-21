import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      
      {/* ===== メインビジュアル (Hero Section) ===== 
        画面いっぱいに背景画像を表示し、その上に文字を載せるレイアウト
      */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        
        {/* 背景画像エリア */}
        <div className="absolute inset-0 z-0">
          {/* ↓↓ ここに表示したい背景画像を指定します ↓↓ */}
          <Image
            src="/hero-bg.png" // publicフォルダに入れた画像ファイル名
            alt="Hero Background"
            fill
            priority // 優先的に読み込む設定
            className="object-cover" // 画面いっぱいにトリミングして表示
          />
          {/* 黒いフィルターをかけて文字を読みやすくする */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* コンテンツエリア (文字など) */}
        <div className="relative z-10 max-w-4xl mx-auto text-white fade-in-up">
          
          <p className="text-sm md:text-base font-bold tracking-widest uppercase mb-4 opacity-90">
            Web Designer & Developer
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight drop-shadow-lg">
            Create Value,<br />
            Design Future.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-100 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            洗練されたデザインと確かな技術で、<br className="hidden md:block"/>
            あなたのビジネスに新しい価値を創造します。
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/works" className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-100 transition shadow-xl">
              制作実績を見る
            </Link>
            <Link href="/contact" className="px-8 py-4 bg-transparent border border-white text-white rounded-full font-bold hover:bg-white/20 transition">
              お問い合わせ
            </Link>

            {/* <a 
              href="https://github.com/shoji0211/cosme-lp.git" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition shadow-xl flex items-center justify-center gap-4"
            >
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span>GitHub</span>
            </a> */}
          </div>
        </div>

        {/* スクロールダウンの矢印 (アニメーション付き) */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>

      </section>

      {/* ===== サービス紹介エリア (以下はそのまま) ===== */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-4 text-slate-800">Service</h3>
            <p className="text-slate-500">提供できる価値</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="group relative h-[320px] overflow-hidden rounded-2xl shadow-md transition duration-300 hover:shadow-xl">
              
              {/* 背景画像エリア */}
              <div className="absolute inset-0 z-0">
                <Image
                  src="/service-uiux.png" // publicフォルダの画像ファイル名
                  alt="UI/UX Design Background"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                {/* 黒いフィルター（文字を読みやすくする） */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition duration-300"></div>
              </div>

              {/* コンテンツエリア（画像の上に表示） */}
              <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white">
                
                <h4 className="mb-3 text-xl font-bold">UI/UX Design</h4>
                <p className="text-sm font-medium leading-relaxed bg-black/20 p-2 rounded text-slate-100 backdrop-blur-sm">
                  Figmaを使用し、ユーザーの使いやすさを第一に考えたデザインを設計します。
                </p>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className="group relative h-[320px] overflow-hidden rounded-2xl shadow-md transition duration-300 hover:shadow-xl">
              
              {/* 背景画像エリア */}
              <div className="absolute inset-0 z-0">
                <Image
                  src="/service-dev.png" 
                  alt="Web Development Background"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                {/* 黒いフィルター */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition duration-300"></div>
              </div>

              {/* コンテンツエリア */}
              <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white">

                <h4 className="mb-3 text-xl font-bold">Web Development</h4>
                <p className="text-sm font-medium leading-relaxed bg-black/20 p-2 rounded text-slate-100 backdrop-blur-sm">
                  Next.js (React) と Tailwind CSS を使用し、高速でSEOに強いWebサイトを構築します。
                </p>
              </div>
            </div>

            {/* Service Card 3 */}
            <div className="group relative h-[320px] overflow-hidden rounded-2xl shadow-md transition duration-300 hover:shadow-xl">
              
              {/* 背景画像エリア */}
              <div className="absolute inset-0 z-0">
                <Image
                  src="/service-growth.png" 
                  alt="Growth Support Background"
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                {/* 黒いフィルター */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition duration-300"></div>
              </div>

              {/* コンテンツエリア */}
              <div className="relative z-10 flex h-full flex-col justify-end p-8 text-white">
                
                <h4 className="mb-3 text-xl font-bold">Growth Support</h4>
                <p className="text-sm font-medium leading-relaxed bg-black/20 p-2 rounded text-slate-100 backdrop-blur-sm">
                  公開後の運用保守や、分析・改善提案まで、ビジネスの成長を支援します。
                </p>
              </div>
            </div>
        </div>
      </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 text-center bg-white border-t border-slate-100">
        <h3 className="text-3xl font-bold mb-6 text-slate-800">Let&apos;s work together.</h3>
        <p className="text-slate-500 mb-8">お仕事のご相談、お待ちしております。</p>
        <Link href="/contact" className="inline-block px-10 py-4 bg-slate-700 text-white rounded-full font-bold hover:bg-slate-500 transition shadow-lg">
          お問い合わせはこちら
        </Link>
      </section>

    </div>
  );
}
