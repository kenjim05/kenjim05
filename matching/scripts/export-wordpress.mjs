/**
 * WordPress 用の書き出しスクリプト
 *
 *   npm run export:wp
 *
 * Astro でビルドしたページから本文を取り出し、WordPress のブロックエディター形式に変換して
 * wordpress/ フォルダに書き出します。
 *
 *   wordpress/import.xml      … WordPress の「ツール → インポート」で一括取り込みするファイル
 *   wordpress/posts/*.html    … 1記事ずつコピーして貼り付ける用（コードエディターに貼る）
 *   wordpress/additional.css  … 外観 → カスタマイズ →「追加 CSS」に貼るデザイン（手で管理）
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parse } from 'node-html-parser';
import YAML from 'yaml';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const ARTICLES_DIR = join(ROOT, 'src/content/articles');
const OUT = join(ROOT, 'wordpress');
const POSTS_OUT = join(OUT, 'posts');

// WordPress 側に移す固定ページ（Astro のパス → WordPress のスラッグ）
const PAGES = [
  { path: 'ranking', slug: 'ranking', title: 'マッチングアプリおすすめ比較【2026年版】' },
  { path: 'about', slug: 'about', title: '運営者情報' },
  { path: 'privacy', slug: 'privacy', title: 'プライバシーポリシー・免責事項' },
];

if (!existsSync(DIST)) {
  console.error('dist/ がありません。先に npm run build を実行してください。');
  process.exit(1);
}

// ---------------------------------------------------------------- HTML → ブロック

/** Astro が付ける data-astro-cid-xxx 属性を取り除く */
function clean(html) {
  return html.replace(/\s+data-astro-cid-[a-z0-9]+(="[^"]*")?/g, '');
}

/** サイト内リンクを WordPress のURL（パーマリンク設定「投稿名」）に合わせる */
function rewriteLinks(html) {
  return html
    .replace(/href="\/articles\/([^"/]+)\/"/g, 'href="/$1/"')
    .replace(/href="\/articles\/"/g, 'href="/"');
}

const block = (name, inner, attrs) =>
  `<!-- wp:${name}${attrs ? ' ' + JSON.stringify(attrs) : ''} -->\n${inner}\n<!-- /wp:${name} -->`;

function listBlock(el) {
  const ordered = el.tagName === 'OL';
  const items = el.childNodes
    .filter((n) => n.tagName === 'LI')
    .map((li) => block('list-item', `<li>${li.innerHTML.replace(/>\s+</g, '><').trim()}</li>`))
    .join('\n');
  const tag = ordered ? 'ol' : 'ul';
  return block('list', `<${tag} class="wp-block-list">${items}</${tag}>`, ordered ? { ordered: true } : undefined);
}

function toBlocks(container) {
  const out = [];
  for (const el of container.childNodes) {
    if (el.nodeType === 3) {
      if (el.text.trim()) out.push(block('paragraph', `<p>${el.text.trim()}</p>`));
      continue;
    }
    if (el.nodeType !== 1) continue;
    const tag = el.tagName;
    const cls = el.getAttribute('class') || '';

    if (tag === 'SCRIPT' || tag === 'H1' || (tag === 'NAV' && cls.includes('bc'))) continue;

    if (/^H[2-6]$/.test(tag)) {
      const level = Number(tag[1]);
      const id = el.getAttribute('id');
      const idAttr = id ? ` id="${id}"` : '';
      out.push(block('heading', `<h${level} class="wp-block-heading"${idAttr}>${el.innerHTML}</h${level}>`, level === 2 ? undefined : { level }));
    } else if (tag === 'P' && !cls) {
      out.push(block('paragraph', `<p>${el.innerHTML}</p>`));
    } else if ((tag === 'UL' || tag === 'OL') && !cls) {
      out.push(listBlock(el));
    } else if (tag === 'TABLE' && !cls) {
      out.push(block('table', `<figure class="wp-block-table"><table class="has-fixed-layout">${el.innerHTML.replace(/>\s+</g, '><').trim()}</table></figure>`));
    } else if (tag === 'BLOCKQUOTE') {
      out.push(block('quote', `<blockquote class="wp-block-quote">${el.innerHTML}</blockquote>`));
    } else {
      // ボタン・比較表・カードなど独自の部品は「カスタムHTML」ブロックにする
      out.push(block('html', el.outerHTML));
    }
  }
  return out.join('\n\n');
}

function extract(htmlPath, { withPrNotice }) {
  const doc = parse(readFileSync(htmlPath, 'utf8'));
  const prose = doc.querySelector('main div.prose');
  if (!prose) throw new Error(`本文が見つかりません: ${htmlPath}`);
  let body = toBlocks(prose);
  if (withPrNotice) {
    const pr = doc.querySelector('p.pr-notice');
    if (pr) body = block('html', pr.outerHTML) + '\n\n' + body;
  }
  return rewriteLinks(clean(body));
}

// ---------------------------------------------------------------- 記事データ

function readFrontmatter(file) {
  const src = readFileSync(file, 'utf8');
  const m = src.match(/^---\n([\s\S]*?)\n---/);
  return m ? YAML.parse(m[1]) : {};
}

const posts = readdirSync(ARTICLES_DIR)
  .filter((f) => /\.mdx?$/.test(f))
  .map((f) => {
    const slug = basename(f).replace(/\.mdx?$/, '');
    const fm = readFrontmatter(join(ARTICLES_DIR, f));
    return { slug, ...fm };
  })
  .filter((p) => !p.draft);

// ---------------------------------------------------------------- 書き出し

if (existsSync(POSTS_OUT)) rmSync(POSTS_OUT, { recursive: true });
mkdirSync(POSTS_OUT, { recursive: true });

const items = [];

for (const p of posts) {
  const html = join(DIST, 'articles', p.slug, 'index.html');
  const content = extract(html, { withPrNotice: p.hasAffiliate !== false });
  writeFileSync(join(POSTS_OUT, `post-${p.slug}.html`), content + '\n');
  items.push({
    type: 'post',
    slug: p.slug,
    title: p.title,
    excerpt: p.description ?? '',
    date: new Date(p.pubDate ?? Date.now()),
    category: p.category ?? 'マッチングアプリの基礎知識',
    tags: p.tags ?? [],
    content,
  });
}

for (const pg of PAGES) {
  const html = join(DIST, pg.path, 'index.html');
  const content = extract(html, { withPrNotice: pg.slug === 'ranking' });
  writeFileSync(join(POSTS_OUT, `page-${pg.slug}.html`), content + '\n');
  items.push({ type: 'page', slug: pg.slug, title: pg.title, excerpt: '', date: new Date(), tags: [], content });
}

// ---------------------------------------------------------------- WXR（インポート用XML）

const cdata = (s) => `<![CDATA[${String(s).replaceAll(']]>', ']]]]><![CDATA[>')}]]>`;
const pad = (n) => String(n).padStart(2, '0');
const wpDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:00`;
const wpDateGmt = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:00`;
const nicename = (s) => encodeURIComponent(s).toLowerCase();

const categories = [...new Set(items.filter((i) => i.category).map((i) => i.category))];
const tags = [...new Set(items.flatMap((i) => i.tags))];

const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0"
  xmlns:excerpt="http://wordpress.org/export/1.2/excerpt/"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:wfw="http://wellformedweb.org/CommentAPI/"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:wp="http://wordpress.org/export/1.2/">
<channel>
  <title>tenshoku-site export</title>
  <link>https://example.com</link>
  <description></description>
  <language>ja</language>
  <wp:wxr_version>1.2</wp:wxr_version>
  <wp:base_site_url>https://example.com</wp:base_site_url>
  <wp:base_blog_url>https://example.com</wp:base_blog_url>
${categories.map((c, i) => `  <wp:category><wp:term_id>${i + 1}</wp:term_id><wp:category_nicename>${nicename(c)}</wp:category_nicename><wp:category_parent></wp:category_parent><wp:cat_name>${cdata(c)}</wp:cat_name></wp:category>`).join('\n')}
${tags.map((t, i) => `  <wp:tag><wp:term_id>${100 + i}</wp:term_id><wp:tag_slug>${nicename(t)}</wp:tag_slug><wp:tag_name>${cdata(t)}</wp:tag_name></wp:tag>`).join('\n')}
${items.map((it, i) => `  <item>
    <title>${cdata(it.title)}</title>
    <dc:creator>${cdata('admin')}</dc:creator>
    <description></description>
    <content:encoded>${cdata(it.content)}</content:encoded>
    <excerpt:encoded>${cdata(it.excerpt)}</excerpt:encoded>
    <wp:post_id>${1000 + i}</wp:post_id>
    <wp:post_date>${wpDate(it.date)}</wp:post_date>
    <wp:post_date_gmt>${wpDateGmt(it.date)}</wp:post_date_gmt>
    <wp:comment_status>closed</wp:comment_status>
    <wp:ping_status>closed</wp:ping_status>
    <wp:post_name>${it.slug}</wp:post_name>
    <wp:status>draft</wp:status>
    <wp:post_parent>0</wp:post_parent>
    <wp:menu_order>0</wp:menu_order>
    <wp:post_type>${it.type}</wp:post_type>
    <wp:post_password></wp:post_password>
    <wp:is_sticky>0</wp:is_sticky>
${it.category ? `    <category domain="category" nicename="${nicename(it.category)}">${cdata(it.category)}</category>\n` : ''}${it.tags.map((t) => `    <category domain="post_tag" nicename="${nicename(t)}">${cdata(t)}</category>\n`).join('')}  </item>`).join('\n')}
</channel>
</rss>
`;

writeFileSync(join(OUT, 'import.xml'), xml);
console.log(`WordPress 用に書き出しました: 投稿 ${posts.length} 件 / 固定ページ ${PAGES.length} 件 → wordpress/`);
