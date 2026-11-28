import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Blog yazıları. Yazım kuralları: docs/icerik/blog-kilavuzu.md */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(120).max(165),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['Başlangıç', 'Pazaryerleri', 'Operasyon', 'Altyapı', 'Tema ve MCP', 'SEO ve GEO']),
    tags: z.array(z.string()).min(1).max(6),
    /** "Kısaca" kutusu: sorunun doğrudan yanıtı */
    summary: z.string(),
    takeaways: z.array(z.string()).min(3).max(5),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3).max(5),
    cta: z.object({ title: z.string() }),
    related: z.array(z.object({ label: z.string(), href: z.string() })).max(4).default([]),
    /** true ise yazı derlenmez (taslak) */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
