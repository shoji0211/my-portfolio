import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Price",
  description: "Web制作および保守・運用の料金プラン一覧です。",
};

export default function Price() {
  return (
    <main className="min-h-screen bg-white py-20 px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* セクションタイトル */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-blue-700 mb-6">Price</h1>
          <p className="text-slate-600 leading-relaxed max-w-2xl mx-auto">
            お客様の課題やご予算に合わせて、最適なプランをご提案いたします。<br className="hidden md:block"/>
            以下は目安の料金となります。詳細はお気軽にお問い合わせください。
          </p>
        </div>

        {/* 料金表 1: Webサイト制作 */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 border-l-4 border-blue-700 pl-4">
            Webサイト制作
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse">
              <thead>
                <tr className="bg-blue-700 text-white">
                  <th className="p-4 text-left w-1/4 border-b-2 border-slate-300">カテゴリ</th>
                  <th className="p-4 text-left w-1/2 border-b-2 border-slate-300">内容</th>
                  <th className="p-4 text-left w-1/4 border-b-2 border-slate-300">料金（税込）</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {/* ライトプラン */}
                <tr className="border-b border-slate-200">
                  <th className="p-5 bg-slate-50 text-left font-bold align-top border-b border-slate-200">
                    ライトプラン<br />
                    <span className="text-xs font-normal text-slate-500">(LP制作など)</span>
                  </th>
                  <td className="p-5 align-top border-b border-slate-200">
                    <ul className="list-disc list-inside space-y-2">
                      <li>トップページデザイン・コーディング</li>
                      <li>お問い合わせフォーム設置</li>
                      <li>スマホ対応（レスポンシブ）</li>
                    </ul>
                  </td>
                  <td className="p-5 text-right font-bold text-lg text-blue-700 align-top whitespace-nowrap border-b border-slate-200">
                    ¥ 50,000 〜
                  </td>
                </tr>
                {/* スタンダードプラン */}
                <tr className="border-b border-slate-200">
                  <th className="p-5 bg-slate-50 text-left font-bold align-top border-b border-slate-200">
                    スタンダードプラン<br />
                    <span className="text-xs font-normal text-slate-500">(小規模サイト)</span>
                  </th>
                  <td className="p-5 align-top border-b border-slate-200">
                    <ul className="list-disc list-inside space-y-2">
                      <li>トップ ＋ 下層5ページ程度</li>
                      <li>WordPress導入（お知らせ更新機能）</li>
                      <li>基本的なSEO内部対策</li>
                    </ul>
                  </td>
                  <td className="p-5 text-right font-bold text-lg text-blue-700 align-top whitespace-nowrap border-b border-slate-200">
                    ¥ 150,000 〜
                  </td>
                </tr>
                {/* プレミアムプラン */}
                <tr className="border-b border-slate-200">
                  <th className="p-5 bg-slate-50 text-left font-bold align-top border-b border-slate-200">
                    プレミアムプラン<br />
                    <span className="text-xs font-normal text-slate-500">(本格的なWeb集客)</span>
                  </th>
                  <td className="p-5 align-top border-b border-slate-200">
                    <ul className="list-disc list-inside space-y-2">
                      <li>完全オリジナルデザイン構築</li>
                      <li>カスタム投稿機能開発</li>
                      <li>Googleアナリティクス設定</li>
                    </ul>
                  </td>
                  <td className="p-5 text-right font-bold text-lg text-blue-700 align-top whitespace-nowrap border-b border-slate-200">
                    ¥ 300,000 〜
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 料金表 2: 保守・運用管理 */}
        <div className="mb-10">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 border-l-4 border-blue-700 pl-4">
            保守・運用管理
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse">
              <thead>
                <tr className="bg-blue-700 text-white">
                  <th className="p-4 text-left w-1/4 border-b-2 border-slate-300">プラン名</th>
                  <th className="p-4 text-left w-1/2 border-b-2 border-slate-300">サポート内容</th>
                  <th className="p-4 text-left w-1/4 border-b-2 border-slate-300">月額料金（税込）</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {/* 基本保守 */}
                <tr className="border-b border-slate-200">
                  <th className="p-5 bg-slate-50 text-left font-bold align-top border-b border-slate-200">
                    基本保守サポート
                  </th>
                  <td className="p-5 align-top border-b border-slate-200">
                    サーバー・ドメイン管理代行、WordPress本体・プラグインの定期アップデート、データの定期バックアップ
                  </td>
                  <td className="p-5 text-right font-bold text-lg text-blue-700 align-top whitespace-nowrap border-b border-slate-200">
                    ¥ 5,000 /月
                  </td>
                </tr>
                {/* 更新サポート */}
                <tr className="border-b border-slate-200">
                  <th className="p-5 bg-slate-50 text-left font-bold align-top border-b border-slate-200">
                    更新サポート付き
                  </th>
                  <td className="p-5 align-top border-b border-slate-200">
                    基本保守サポートの内容に加え、月3回までのテキスト・画像差し替え作業を代行します。
                  </td>
                  <td className="p-5 text-right font-bold text-lg text-blue-700 align-top whitespace-nowrap border-b border-slate-200">
                    ¥ 15,000 /月
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-right text-sm text-slate-500 mt-4">
            ※ドメイン・サーバーの実費は別途必要となります。
          </p>
        </div>

      </div>
    </main>
  );
}