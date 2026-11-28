import type { APIRoute } from 'astro';
import { aiCrawlerPolicy, aiSearchBots, aiTrainingBots } from '@/data/seo';

const block = (bots: string[], allow: boolean) =>
  bots.map((b) => `User-agent: ${b}\n${allow ? 'Allow: /' : 'Disallow: /'}`).join('\n\n');

export const GET: APIRoute = ({ site }) => {
  const body = [
    '# Arama motorları',
    'User-agent: *\nAllow: /',
    '# AI yanıt motorları (atıf yapan arama) — GEO',
    block(aiSearchBots, aiCrawlerPolicy.search),
    '# Model eğitimi botları',
    block(aiTrainingBots, aiCrawlerPolicy.training),
    `Sitemap: ${new URL('sitemap-index.xml', site)}`,
  ].join('\n\n');
  return new Response(body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
