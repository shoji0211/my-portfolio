import type { Metadata } from "next";

// 1. メタデータの設定
export const metadata: Metadata = {
  title: "Contact",
  description: "お仕事のご依頼・ご相談はこちらから。",
};

// 2. ページの中身
export default function Contact() {
  return (
    <main className="min-h-screen bg-slate-50 p-10">
      
      <h1 className="text-4xl font-bold text-slate-900 mb-10 text-center">
        Contact
        <span className="block text-base font-normal text-slate-500 mt-2">お問い合わせ</span>
      </h1>

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-slate-100">
        <p className="text-center text-slate-600 mb-8">
          お仕事のご依頼・ご相談は、以下のフォームよりお気軽にお問い合わせください。<br />
          通常、2営業日以内に返信いたします。
        </p>

        {/* Googleフォーム埋め込みエリア */}
        <div className="w-full flex justify-center">
          
          {/* ↓↓↓ src="" の中身を、あなたのGoogleフォームのURLに書き換えてください ↓↓↓ */}
          <iframe src="https://docs.google.com/forms/d/e/1FAIpQLScVI2SXwzlkOZIAW-gfu_PxllSK-3DANKWYvgjxb52JaxZ2OA/viewform?embedded=true" width="640" height="2744" >
              読み込んでいます…
          </iframe>
          

        </div>
      </div>

    </main>
  );
}