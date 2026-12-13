import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default('マッチングアプリの基礎知識'),
    tags: z.array(z.string()).default([]),
    /** 広告リンクを含む記事は true（PR表記が自動で出ます） */
    hasAffiliate: z.boolean().default(true),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
