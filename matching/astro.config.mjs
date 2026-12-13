// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// TODO: 独自ドメインを取得したら書き換えてください（sitemap・canonical に使われます）
const SITE_URL = 'https://example.com';

export default defineConfig({
  site: SITE_URL,
  integrations: [mdx(), sitemap()],
  trailingSlash: 'always',
  // リポジトリ直下の転職サイトの tsconfig.json を読みにいかないようにする（@/ の別名は Astro 側で解決されます）
  vite: {
    resolve: { tsconfigPaths: false },
    build: { rolldownOptions: { tsconfig: fileURLToPath(new URL('./tsconfig.json', import.meta.url)) } },
  },
});
