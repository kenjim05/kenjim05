/**
 * 紹介するマッチングアプリ／婚活サービスのデータ。
 *
 * ▼ A8.net のリンクの貼り方
 * A8.net の管理画面「広告リンク作成」で発行されるコードは、次のような形です。
 *
 *   <a href="https://px.a8.net/svt/ejp?a8mat=XXXXXX" rel="nofollow">テキスト</a>
 *   <img border="0" width="1" height="1" src="https://www12.a8.net/0.gif?a8mat=XXXXXX" alt="">
 *
 * - a の href           → affiliate.url
 * - img の src（計測用） → affiliate.pixel
 * に貼り付けてください。計測用の画像を消すと成果が計測されないことがあるため、必ず両方入れます。
 *
 * ※ 下のデータはすべてダミーです。実在のサービス名・料金・会員数・特徴は、
 *   A8.net の案件ページと公式サイトで確認してから書き換えてください。
 *   「会員数No.1」「成婚率〇%」などは、出典と調べた時点を書かないと景品表示法に触れるおそれがあります。
 */

export type MatchingApp = {
  id: string;
  name: string;
  type: 'マッチングアプリ' | '婚活サイト' | '結婚相談所';
  /** 主な目的 */
  purpose: ('恋活' | '婚活' | '友達・趣味')[];
  catchcopy: string;
  /** 評価（運営者の主観。1〜5） */
  rating: number;
  /** 多い年代・向いている人（例: 20代, 再婚） */
  targets: string[];
  /** 料金。出典と時点を必ず書く */
  price: { male: string; female: string };
  /** 会員数など。出典と時点を必ず書く */
  members: string;
  /** 本人確認・安全対策 */
  safety: string[];
  pros: string[];
  cons: string[];
  affiliate: {
    url: string;
    pixel?: string;
  };
};

export const apps: MatchingApp[] = [
  {
    id: 'sample-a',
    name: 'サンプルアプリA',
    type: 'マッチングアプリ',
    purpose: ['恋活', '婚活'],
    catchcopy: '会員が多く、地方でも相手を探しやすい定番アプリ',
    rating: 4.5,
    targets: ['20代', '30代', '地方在住'],
    price: { male: '月額 0,000円〜（2026年12月 公式サイトより）', female: '無料' },
    members: '累計 約0,000万人（2026年12月 公式サイトより）',
    safety: ['公的書類による年齢確認', '24時間の監視体制', '通報・ブロック機能'],
    pros: ['検索条件が細かく、好みの相手を探しやすい', '趣味のコミュニティから話題を作りやすい'],
    cons: ['人気の人には「いいね」が集中しやすい'],
    affiliate: {
      url: 'https://px.a8.net/svt/ejp?a8mat=SAMPLE_A',
      pixel: 'https://www12.a8.net/0.gif?a8mat=SAMPLE_A',
    },
  },
  {
    id: 'sample-b',
    name: 'サンプル婚活サイトB',
    type: '婚活サイト',
    purpose: ['婚活'],
    catchcopy: '結婚を真剣に考える人が多い、30代以上向けの婚活サービス',
    rating: 4.2,
    targets: ['30代', '40代', '再婚'],
    price: { male: '月額 0,000円〜（2026年12月 公式サイトより）', female: '月額 0,000円〜（2026年12月 公式サイトより）' },
    members: '会員 約00万人（2026年12月 公式サイトより）',
    safety: ['公的書類による年齢確認', '独身証明書の提出（任意）', '通報・ブロック機能'],
    pros: ['男女とも有料なので真剣な人が多い', '結婚観をプロフィールで細かく伝えられる'],
    cons: ['20代前半の会員は少なめ'],
    affiliate: {
      url: 'https://px.a8.net/svt/ejp?a8mat=SAMPLE_B',
      pixel: 'https://www12.a8.net/0.gif?a8mat=SAMPLE_B',
    },
  },
  {
    id: 'sample-c',
    name: 'サンプル結婚相談所C',
    type: '結婚相談所',
    purpose: ['婚活'],
    catchcopy: '担当カウンセラーがお見合いの調整から交際までサポート',
    rating: 4.0,
    targets: ['30代', '40代', '忙しい人'],
    price: { male: '入会金 00,000円＋月会費 0,000円（2026年12月 公式サイトより）', female: '入会金 00,000円＋月会費 0,000円（2026年12月 公式サイトより）' },
    members: '会員 約0万人（2026年12月 公式サイトより）',
    safety: ['独身証明書・収入証明書の提出が必須', '対面またはオンラインでの本人面談'],
    pros: ['身元が確認された相手とだけ会える', 'お見合いの日程調整を任せられる'],
    cons: ['アプリに比べて費用が高い'],
    affiliate: {
      url: 'https://px.a8.net/svt/ejp?a8mat=SAMPLE_C',
      pixel: 'https://www12.a8.net/0.gif?a8mat=SAMPLE_C',
    },
  },
];

export function getApp(id: string): MatchingApp {
  const app = apps.find((a) => a.id === id);
  if (!app) throw new Error(`apps.ts に id="${id}" のサービスがありません`);
  return app;
}
