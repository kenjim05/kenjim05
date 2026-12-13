// サイト全体の設定。ここを書き換えればヘッダー・フッター・メタ情報に反映されます。
export const SITE = {
  name: 'マッチングナビ（仮）',
  tagline: '目的に合うマッチングアプリが見つかる',
  description:
    'マッチングアプリ・婚活サービスを目的・年代・料金で比較し、安全な使い方や選び方を解説する情報サイトです。',
  author: '運営者名（仮）',
  // 運営者情報ページに表示する問い合わせ先（フォームURLなど）
  contactUrl: 'https://forms.gle/xxxxxxxx',
  lang: 'ja',
};

export const NAV = [
  { href: '/', label: 'ホーム' },
  { href: '/ranking/', label: 'おすすめ比較' },
  { href: '/safety/', label: '安全な使い方' },
  { href: '/articles/', label: '記事一覧' },
  { href: '/about/', label: '運営者情報' },
];
