# マッチングアプリ比較サイト（Astro ひな形）

マッチングアプリ・婚活サービスを比較・紹介し、A8.net などのアフィリエイトで収益化する情報サイトのひな形です。
リポジトリ直下の転職サイトと同じ作りで、このフォルダだけで独立して動きます。

> このサイトは「紹介サイト」です。会員登録や異性の紹介はしないため、インターネット異性紹介事業の届出は不要です。
> 自分で会員同士をつなぐ機能を付ける場合は、届出と年齢確認が法律で必要になります。

キーワード調査の結果と、最初に書く10記事の案は [`docs/keyword-research.md`](docs/keyword-research.md) にあります。

## はじめかた

```bash
cd matching
npm install
npm run dev      # http://localhost:4321 で確認
npm run build    # dist/ に公開用ファイルを出力
```

## まず書き換えるところ

| ファイル | 内容 |
|---|---|
| `src/data/site.ts` | サイト名・キャッチコピー・運営者名・問い合わせ先 |
| `astro.config.mjs` / `public/robots.txt` | 公開するドメイン（`https://example.com` を置き換え） |
| `src/data/apps.ts` | 紹介するサービス・料金・会員数と **A8.net の広告リンク**（今はすべてダミー） |
| `src/pages/about.astro` | 運営者のプロフィール（利用経験を書くと信頼につながります） |
| `src/pages/safety.astro` | 安全な使い方・相談先（公開前に最新情報を確認） |
| `src/pages/privacy.astro` | プライバシーポリシー・免責事項 |

## 記事の書き方

`src/content/articles/` に `.mdx` ファイルを追加すると、`/articles/ファイル名/` というページになります。

```mdx
---
title: "記事タイトル"
description: "検索結果に表示される説明文（120字くらい）"
pubDate: 2026-12-13
category: "年代別の婚活"
hasAffiliate: true   # 広告を含む記事は true（PR表記と18歳未満の注意が自動で出ます）
draft: false
---

<AffiliateButton id="sample-a" label="無料で登録する" />
<AppCard id="sample-a" rank={1} />
<ComparisonTable ids={['sample-a', 'sample-b']} />
<Point type="warn" title="注意">注意書き</Point>
```

## 法律・規約のチェックリスト

- [ ] 広告を含むページの先頭に PR 表記がある（ステマ規制、2023年10月〜）
- [ ] 「18歳未満・高校生は利用できない」ことを表示している（自動で出ます）
- [ ] 紹介するサービスが「インターネット異性紹介事業」の届出をしていることを公式サイトで確認した
- [ ] 「会員数No.1」「成婚率〇%」などは、根拠と出典・時点を書いている（景品表示法）
- [ ] 性的な表現や「すぐ会える」「確実に出会える」などの誇大な表現を使っていない
- [ ] A8.net の各案件の禁止事項（リスティング広告の禁止キーワード、SNSでの宣伝の可否など）を確認した
- [ ] Google AdSense などを併用する場合、出会い系・マッチングのコンテンツに関するポリシーを確認した

## 公開（Cloudflare Pages の例）

1. このリポジトリを Cloudflare Pages につなぐ
2. ルートディレクトリ `matching`、ビルドコマンド `npm run build`、出力先 `dist`
3. 独自ドメインを設定し、`astro.config.mjs` の `SITE_URL` を書き換える

## WordPress に投稿する

```bash
npm run export:wp
```

`matching/wordpress/` フォルダに、WordPress のインポート用ファイルと、1本ずつ貼り付ける用のHTMLができます。
