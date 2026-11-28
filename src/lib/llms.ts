import { home } from '@/data/pages/home';
import { importSection, seoSection } from '@/data/pages/home-sections';
import { platformPages, platformPath } from '@/data/pages/platform';
import { about } from '@/data/pages/inner';
import { integrationsDirectory, integrationCategories, providers } from '@/data/pages/integrations';
import { contentPages } from '@/data/content';
import type { PageContent, Section } from '@/data/content/schema';
import { organization } from '@/data/seo';
import { postPath, type Post } from '@/lib/blog';

/**
 * llms.txt (https://llmstxt.org) — AI asistanlarına sitenin özetini ve kanonik sayfalarını verir.
 * Yalnız yayındaki (status: 'ready') sayfalardan üretilir; noindex sayfalar ve editör notları girmez.
 */
const live = () => contentPages.filter((p) => p.status === 'ready');
const orders = platformPages.find((p) => p.slug === 'siparis-stok')!;

const groups: [string, (p: PageContent) => boolean][] = [
  ['Platform', (p) => p.path.startsWith('/tr/platform/')],
  ['Entegrasyonlar', (p) => p.path.startsWith('/tr/entegrasyonlar/')],
  ['Temalar ve ajanslar', (p) => p.path.startsWith('/tr/temalar/') || p.path.startsWith('/tr/ajanslar/')],
  ['Ticari', (p) => ['/tr/fiyatlar/', '/tr/magaza-tasima/'].includes(p.path)],
  ['Kaynaklar', (p) => p.path.startsWith('/tr/kaynaklar/') || ['/tr/yardim/', '/tr/iletisim/'].includes(p.path)],
];

export function llmsIndex(site: URL, posts: Post[] = []) {
  const u = (p: string) => new URL(p, site).href;
  const line = (p: { navLabel: string; path: string; intro: string }) => `- [${p.navLabel}](${u(p.path)}): ${p.intro}`;
  const sections = groups
    .map(([title, match]) => {
      const items = live().filter(match).map(line);
      if (title === 'Platform') items.push(line({ navLabel: orders.navLabel, path: platformPath(orders.slug), intro: orders.intro }));
      if (title === 'Entegrasyonlar') items.unshift(line({ navLabel: 'Entegrasyon dizini', path: integrationsDirectory.path, intro: integrationsDirectory.intro }));
      return items.length ? `## ${title}\n\n${items.join('\n')}` : '';
    })
    .filter(Boolean)
    .join('\n\n');

  return `# ShopiLens

> ${organization.description}

ShopiLens Türkiye'deki satıcılar için Türkçe bir e-ticaret platformudur. Bu dosya sitenin kanonik sayfalarını listeler. Tüm sayfa metinlerinin düz metin hâli: ${u('/llms-full.txt')}

${sections}

${posts.length ? `## Blog\n\n${posts.map((p) => `- [${p.data.title}](${u(postPath(p))}): ${p.data.summary}`).join('\n')}\n\n` : ''}## Sık sorulan sorular

${home.plans.faq.map((f) => `- ${f.q} ${f.a}`).join('\n')}

## Optional

- [Ana sayfa](${u('/tr/')}): ${home.hero.intro}
- [Hakkımızda](${u(about.path)}): ${about.hero.body}
- [Demo talep et](${u('/tr/demo/')}): ShopiLens’i kendi ürünlerin ve satış kanalların üzerinden değerlendirmek için görüşme talebi.
`;
}

function sectionText(s: Section): string {
  if (s.type === 'demo') return '';
  const head = `### ${s.title}\n\n`;
  switch (s.type) {
    case 'split':
      return head + s.body + (s.bullets ? '\n\n' + s.bullets.map((b) => `- ${b}`).join('\n') : '');
    case 'steps':
      return head + (s.intro ? s.intro + '\n\n' : '') + s.items.map((it, i) => `${i + 1}. **${it.title}** ${it.body}`).join('\n');
    case 'cards':
      return head + (s.intro ? s.intro + '\n\n' : '') + s.items.map((it) => `- **${it.title}:** ${it.body}`).join('\n');
    case 'scope':
      return head + `${s.includedTitle ?? 'Kapsamda'}:\n${s.included.map((b) => `- ${b}`).join('\n')}\n\n${s.limitsTitle ?? 'Bilmen gerekenler'}:\n${s.limits.map((b) => `- ${b}`).join('\n')}`;
    case 'table':
      return head + (s.intro ? s.intro + '\n\n' : '') + `| ${s.columns.join(' | ')} |\n| ${s.columns.map(() => '---').join(' | ')} |\n` + s.rows.map((r) => `| ${r.join(' | ')} |`).join('\n');
    case 'links':
      return head + (s.intro ? s.intro + '\n\n' : '') + s.items.map((it) => `- ${it.label}${it.description ? ': ' + it.description : ''}`).join('\n');
  }
}

export function llmsFull(site: URL, posts: Post[] = []) {
  const u = (p: string) => new URL(p, site).href;
  const parts: string[] = [];
  parts.push(`# ShopiLens\n\n> ${organization.description}\n\nKaynak: ${u('/tr/')}`);

  parts.push(
    `## ${home.hero.title}\n\nURL: ${u('/tr/')}\n\n${home.hero.intro}\n\n` +
      [
        { title: home.channels.title, body: `${home.channels.intro} Kanallar: ${home.channels.items.map((c) => c.name).join(', ')}.` },
        { title: home.orders.title.join(' '), body: home.orders.body },
        { title: home.themes.title, body: home.themes.body },
        { title: importSection.title, body: importSection.lead },
        { title: seoSection.title, body: seoSection.body },
      ].map((f) => `### ${f.title}\n\n${f.body}`).join('\n\n') +
      `\n\n### ${home.closing.title}\n\n${home.closing.body}\n\n### Sık sorulan sorular\n\n` +
      home.plans.faq.map((f) => `**${f.q}**\n${f.a}`).join('\n\n'),
  );

  parts.push(
    `## ${orders.navLabel}: ${orders.h1}\n\nURL: ${u(platformPath(orders.slug))}\n\n${orders.intro}\n\n` +
      orders.sections.map((s) => `### ${s.title}\n\n${s.body}`).join('\n\n'),
  );

  for (const p of live()) {
    parts.push(
      `## ${p.navLabel}: ${p.h1}\n\nURL: ${u(p.path)}\n\n${p.intro}\n\n` +
        p.sections.map(sectionText).filter(Boolean).join('\n\n') +
        (p.faq?.length ? '\n\n### Sık sorulan sorular\n\n' + p.faq.map((f) => `**${f.q}**\n${f.a}`).join('\n\n') : ''),
    );
  }

  parts.push(
    `## Entegrasyon dizini: ${integrationsDirectory.h1}\n\nURL: ${u(integrationsDirectory.path)}\n\n${integrationsDirectory.intro}\n\nKategoriler: ${integrationCategories.map((c) => c.label).join(', ')}.\n\n` +
      providers.map((pr) => `- ${pr.name} (${pr.category})${pr.operations.length ? ': ' + pr.operations.join(', ') : ''}`).join('\n'),
  );
  parts.push(`## Hakkımızda: ${about.hero.title}\n\nURL: ${u(about.path)}\n\n${about.hero.body}\n\n### ${about.why.title}\n\n${about.why.body}\n\n### ${about.tech.title}\n\n${about.tech.body}`);
  for (const p of posts) {
    parts.push(
      `## Blog: ${p.data.title}\n\nURL: ${u(postPath(p))}\nTarih: ${p.data.pubDate.toISOString().slice(0, 10)}\n\nKısaca: ${p.data.summary}\n\n${(p.body ?? '').trim()}\n\n### Sık sorulan sorular\n\n` +
        p.data.faq.map((f) => `**${f.q}**\n${f.a}`).join('\n\n'),
    );
  }
  return parts.join('\n\n---\n\n') + '\n';
}
