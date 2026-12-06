import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    keyword: z.string(),
    excerpt: z.string(),
    related: z.enum(['towing-seo', 'gbp', 'ads', 'lsa', 'web', 'reviews']),
    answer: z.string(),
    cover: image().optional(),
    coverAlt: z.string().optional(),
    coverCredit: z.string().optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { blog };
