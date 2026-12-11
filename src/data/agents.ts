/**
 * 紹介する転職エージェント／転職サイトのデータ。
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
 * ※ 下のデータはすべてダミーです。実在のサービス名・報酬条件・特徴は、
 *   A8.net の案件ページと公式サイトで確認してから書き換えてください。
 *   根拠のない「No.1」「業界最大級」などの表現は景品表示法に触れるおそれがあります。
 */

export type Agent = {
  id: string;
  name: string;
  type: 'エージェント' | '転職サイト' | 'スカウト';
  catchcopy: string;
  /** 評価（運営者の主観。1〜5） */
  rating: number;
  /** 対象（例: 20代, ITエンジニア） */
  targets: string[];
  /** 公開求人数など。出典と時点を必ず書く */
  jobs: string;
  area: string;
  pros: string[];
  cons: string[];
  affiliate: {
    url: string;
    pixel?: string;
  };
};

export const agents: Agent[] = [
  {
    id: 'sample-a',
    name: 'サンプルエージェントA',
    type: 'エージェント',
    catchcopy: '幅広い職種の求人を扱う総合型エージェント',
    rating: 4.5,
    targets: ['20代', '30代', '未経験可'],
    jobs: '公開求人 約00,000件（2026年12月 公式サイトより）',
    area: '全国',
    pros: ['求人の数が多く比較しやすい', '書類添削・面接対策がある'],
    cons: ['担当者によって対応の差がある'],
    affiliate: {
      url: 'https://px.a8.net/svt/ejp?a8mat=SAMPLE_A',
      pixel: 'https://www12.a8.net/0.gif?a8mat=SAMPLE_A',
    },
  },
  {
    id: 'sample-b',
    name: 'サンプル転職サイトB',
    type: '転職サイト',
    catchcopy: '自分のペースで求人を探せる転職サイト',
    rating: 4.0,
    targets: ['20代', '30代', '40代'],
    jobs: '公開求人 約00,000件（2026年12月 公式サイトより）',
    area: '全国',
    pros: ['気になる求人に自分で応募できる', 'エージェント機能も併用できる'],
    cons: ['求人が多く絞り込みに時間がかかる'],
    affiliate: {
      url: 'https://px.a8.net/svt/ejp?a8mat=SAMPLE_B',
      pixel: 'https://www12.a8.net/0.gif?a8mat=SAMPLE_B',
    },
  },
  {
    id: 'sample-c',
    name: 'サンプルスカウトC',
    type: 'スカウト',
    catchcopy: '経歴を登録すると企業から声がかかるスカウト型',
    rating: 3.8,
    targets: ['30代', '40代', '管理職'],
    jobs: '公開求人 約00,000件（2026年12月 公式サイトより）',
    area: '全国・海外',
    pros: ['待っているだけで市場価値がわかる'],
    cons: ['経験が浅いとスカウトが少ない'],
    affiliate: {
      url: 'https://px.a8.net/svt/ejp?a8mat=SAMPLE_C',
      pixel: 'https://www12.a8.net/0.gif?a8mat=SAMPLE_C',
    },
  },
];

export function getAgent(id: string): Agent {
  const agent = agents.find((a) => a.id === id);
  if (!agent) throw new Error(`agents.ts に id="${id}" のエージェントがありません`);
  return agent;
}
