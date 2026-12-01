export type Work = {
  id: string;
  title: string;
  category: string;
  summary: string;
  target: string;
  purpose: string;
  role: string;
  details: string[];
  technologies: string[];
  image?: string;
  demoUrl?: string;
  featured?: boolean;
  note?: string;
};

export const works: Work[] = [
  {
    id: 'cosme-lp',
    title: 'コスメブランド「ミヤスキン」LP',
    category: '自主制作・ランディングページ',
    summary: '自然派スキンケア商品の魅力を、清潔感のあるビジュアルと購入までの流れで伝えるLPです。',
    target: '肌へのやさしさや成分を重視してスキンケア商品を選ぶ方',
    purpose: '商品の特徴と価格を順序立てて伝え、購入を検討しやすいページにすること',
    role: '企画・ワイヤーフレーム・デザイン・コーディング',
    details: [
      'ピンク・ブルー・ゴールドを使い、商品写真と訴求内容を大きく表示',
      '価格と購入導線を先に示し、肌の悩みや配合成分の説明へつなぐ構成',
      'CSSの画面幅別スタイルで、スマートフォン表示にも対応',
    ],
    technologies: ['Figma', 'HTML', 'CSS'],
    image: '/cosme-lp.webp',
    demoUrl: '/cosme-lp/index.html',
    featured: true,
    note: 'デモサイトのため、購入ボタンは動作しません。',
  },
  {
    id: 'fitness-lp',
    title: 'パーソナルジムLP',
    category: '自主制作・ランディングページ',
    summary: '初心者向けパーソナルジムを想定し、サービス内容と料金を力強く分かりやすく見せるLPです。',
    target: '運動初心者で、マンツーマンのトレーニングを検討している方',
    purpose: '不安を解消しながら、体験予約を検討できる情報を一つのページにまとめること',
    role: '企画・ワイヤーフレーム・デザイン・コーディング',
    details: [
      '濃いグレーとピンクを中心に、見出しと料金をはっきり表示',
      'コンセプト、悩み、体験導線、サポート内容、料金の順に構成',
      'CSSの画面幅別スタイルで、パソコンとスマートフォンに対応',
    ],
    technologies: ['Figma', 'HTML', 'CSS'],
    image: '/fitness-lp.webp',
    demoUrl: '/fitness-lp/index.html',
    featured: true,
    note: 'デモサイトのため、予約・問い合わせボタンは動作しません。',
  },
  {
    id: 'ms-web',
    title: 'MS WEB 営業用サイト（当サイト）',
    category: '自主制作・Webサイト',
    summary: '個人店・小規模事業者が、依頼内容や料金、相談方法を迷わず確認できるように設計した当サイトです。',
    target: 'ホームページやLPの制作・改修を検討している個人店・小規模事業者',
    purpose: 'サービス、制作実績、料金、相談方法を分かりやすく伝えること',
    role: '情報設計・デザイン・コーディング',
    details: ['営業サイトとして必要な情報を整理', 'レスポンシブ表示とアクセシビリティに配慮'],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    demoUrl: '/',
  },
  {
    id: 'it-corporate',
    title: 'IT企業コーポレートサイト',
    category: '自主制作・UIデザイン',
    summary: '青を基調に、企業としての信頼感と情報の見つけやすさを意識した自主制作です。',
    target: 'IT企業のサービスを比較・検討する方',
    purpose: '企業情報とサービス内容を整理して伝えること',
    role: 'UIデザイン・プロトタイプ制作',
    details: ['掲載用の画像と詳細情報を現在整理しています。'],
    technologies: ['Figma'],
    note: '公開できるデモリンクは現在ありません。',
  },
  {
    id: 'cafe-lp',
    title: 'カフェ キャンペーンLP',
    category: '自主制作・ランディングページ',
    summary: '季節限定メニューを想定し、商品の写真を主役にした自主制作LPです。',
    target: '季節限定メニューに興味を持つカフェ利用者',
    purpose: 'メニューの魅力を伝え、来店を検討してもらうこと',
    role: 'LPデザイン',
    details: ['掲載用の画像と詳細情報を現在整理しています。'],
    technologies: ['Figma'],
    note: '公開できるデモリンクは現在ありません。',
  },
  {
    id: 'wordpress-theme',
    title: '個人ブログ向けWordPressテーマ',
    category: '自主制作・WordPress',
    summary: '記事の読みやすさと更新のしやすさを意識した、ミニマルなブログテーマの自主制作です。',
    target: '自分で記事を更新したい個人ブログ運営者',
    purpose: '読者が記事を読みやすく、運営者が更新しやすい構成にすること',
    role: 'WordPressテーマ制作',
    details: ['掲載用の画像と詳細情報を現在整理しています。'],
    technologies: ['WordPress'],
    note: '公開できるデモリンクは現在ありません。',
  },
];

export const featuredWorks = works.filter((work) => work.featured);
