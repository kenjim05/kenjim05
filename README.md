# 転職アフィリエイトサイト（Astro ひな形）

A8.net のアフィリエイトを使った転職情報サイトのひな形です。[Astro](https://astro.build/) で作った静的サイトなので、サーバー代をかけずに Cloudflare Pages や GitHub Pages で公開できます。

> マッチングアプリ比較サイトのひな形は [`matching/`](matching/README.md) フォルダにあります（このサイトとは別に動きます）。

## はじめかた

```bash
npm install
npm run dev      # http://localhost:4321 で確認
npm run build    # dist/ に公開用ファイルを出力
```

## まず書き換えるところ

| ファイル | 内容 |
|---|---|
| `src/data/site.ts` | サイト名・キャッチコピー・運営者名・問い合わせ先 |
| `astro.config.mjs` / `public/robots.txt` | 公開するドメイン（`https://example.com` を置き換え） |
| `src/data/agents.ts` | 紹介するサービスと **A8.net の広告リンク**（今はすべてダミー） |
| `src/pages/about.astro` | 運営者のプロフィール（検索評価に大きく影響します） |
| `src/pages/privacy.astro` | プライバシーポリシー・免責事項 |

## A8.net のリンクの入れ方

A8.net で発行される広告コードの `href` と、計測用 `img` の `src` を `src/data/agents.ts` の `affiliate.url` / `affiliate.pixel` に貼ります。

```ts
affiliate: {
  url: 'https://px.a8.net/svt/ejp?a8mat=XXXXXX',
  pixel: 'https://www12.a8.net/0.gif?a8mat=XXXXXX',
},
```

リンクには自動で `rel="nofollow sponsored"` が付きます。

## 記事の書き方

`src/content/articles/` に `.mdx` ファイルを追加すると、`/articles/ファイル名/` というページになります。

```mdx
---
title: "記事タイトル"
description: "検索結果に表示される説明文（120字くらい）"
pubDate: 2026-12-11
category: "年代別の転職"
hasAffiliate: true   # 広告を含む記事は true（PR表記が自動で出ます）
draft: false         # true にすると公開されません
---

本文…

<AffiliateButton id="sample-a" label="無料で相談する" />
<AgentCard id="sample-a" rank={1} />
<ComparisonTable ids={['sample-a', 'sample-b']} />
<Point type="warn" title="注意">注意書き</Point>
```

記事の中では、上の部品を `import` なしで使えます。

## 法律・規約のチェックリスト

- [ ] 広告を含むページの先頭に PR 表記がある（ステマ規制、2023年10月〜）
- [ ] 「No.1」「業界最大級」などは、根拠と出典を書いている（景品表示法）
- [ ] 求人数などの数字に、出典と調べた時点を書いている
- [ ] A8.net の各案件の禁止事項（公式サイトと誤解される表現・特定キーワードでの広告出稿など）を確認した

## 公開（Cloudflare Pages の例）

1. このリポジトリを Cloudflare Pages につなぐ
2. ビルドコマンド `npm run build`、出力先 `dist`
3. 独自ドメインを設定し、`astro.config.mjs` の `SITE_URL` を書き換える

## WordPress に投稿する

```bash
npm run export:wp
```

`wordpress/` フォルダに、WordPress のインポート用ファイル（`import.xml`）と、1本ずつ貼り付ける用のブロック形式のHTMLができます。手順は [`wordpress/README.md`](wordpress/README.md) を見てください。
