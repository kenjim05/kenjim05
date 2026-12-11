// サイト全体の設定。ここを書き換えればヘッダー・フッター・メタ情報に反映されます。
export const SITE = {
  name: '転職ナビ（仮）',
  tagline: 'あなたに合う転職エージェントが見つかる',
  description:
    '転職エージェント・転職サイトを比較し、年代・職種・状況別に選び方を解説する情報サイトです。',
  author: '運営者名（仮）',
  // 運営者情報ページに表示する問い合わせ先（フォームURLなど）
  contactUrl: 'https://forms.gle/xxxxxxxx',
  lang: 'ja',
};

export const NAV = [
  { href: '/', label: 'ホーム' },
  { href: '/ranking/', label: 'おすすめ比較' },
  { href: '/articles/', label: '記事一覧' },
  { href: '/about/', label: '運営者情報' },
];
