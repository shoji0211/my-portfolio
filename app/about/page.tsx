import Link from 'next/link';
import Image from 'next/image'; // ← これを追加！

export default function About() {
  return (
    <main className="min-h-screen bg-white py-12 px-6 md:px-20">
      
      <div className="max-w-4xl mx-auto">
        
        {/* ヘッダー部分 */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">About Me</h1>
          <p className="text-slate-600">私について</p>
        </div>

        {/* プロフィール本文 */}
        <div className="flex flex-col md:flex-row gap-12 items-start mb-20">
          
          {/* 画像エリア */}
          {/* relative を追加して、中の画像の基準点にします */}
          <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full bg-slate-200 flex-shrink-0 mx-auto overflow-hidden shadow-xl border-4 border-white">
             <Image
               src="/my.profile.png" // publicフォルダに入れた画像
               alt="プロフィール画像"
               fill // 親要素に合わせてサイズ自動調整
               className="object-cover" // 枠からはみ出る部分はカットして埋める
             />
          </div>

          <div className="flex-1">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
              デザインと技術で、<br/>ビジネスの課題を解決します。
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              はじめまして。Webデザイナー・エンジニアとして活動しています。<br/>
              私の強みは、<strong className="text-blue-600">「Figmaによる美しいUIデザイン」</strong>と<strong className="text-blue-600">「Next.jsによる高速な実装」</strong>を一人で完結できることです。
            </p>
            <p className="text-slate-600 leading-relaxed">
              デザインを作るだけでなく、SEO（検索順位）や表示速度、更新のしやすさまで考慮したWebサイトを構築し、お客様のビジネスの成長をサポートします。
            </p>
          </div>
        </div>

        {/* スキルセット */}
        <div className="mb-20">
          <h3 className="text-xl font-bold text-slate-800 border-l-4 border-blue-600 pl-4 mb-8">
            Skill Set
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Design Skills */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                <span role="img" aria-label="art">🎨</span> Design
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex justify-between">
                  <span>Figma (UI/Prototyping)</span>
                  <span className="font-bold text-blue-600">Expert</span>
                </li>
                <li className="flex justify-between">
                  <span>Photoshop / Illustrator</span>
                  <span className="font-bold text-blue-600">Basic</span>
                </li>
                <li className="flex justify-between">
                  <span>UI/UX Design Principles</span>
                  <span className="font-bold text-blue-600">Advanced</span>
                </li>
              </ul>
            </div>

            {/* Engineering Skills */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                <span role="img" aria-label="tech">⚡</span> Engineering
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex justify-between">
                  <span>HTML / CSS (Tailwind)</span>
                  <span className="font-bold text-blue-600">Expert</span>
                </li>
                <li className="flex justify-between">
                  <span>React / Next.js</span>
                  <span className="font-bold text-blue-600">Advanced</span>
                </li>
                <li className="flex justify-between">
                  <span>Vercel / Git</span>
                  <span className="font-bold text-blue-600">Standard</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-blue-600 text-white p-10 rounded-2xl shadow-lg">
          <h3 className="text-2xl font-bold mb-4">お仕事のご相談はこちら</h3>
          <p className="mb-8 opacity-90">些細なことでもお気軽にご連絡ください。</p>
          <Link href="/contact" className="inline-block bg-white text-blue-600 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition">
            お問い合わせフォームへ
          </Link>
        </div>

      </div>
    </main>
  );
}