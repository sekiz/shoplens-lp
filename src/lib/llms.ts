import { home } from '@/data/pages/home';
import { importSection, seoSection } from '@/data/pages/home-sections';
import { platformPages, platformPath } from '@/data/pages/platform';
import { integrationsDirectory, integrationCategories, providers } from '@/data/pages/integrations';
import { organization } from '@/data/seo';

/**
 * llms.txt (https://llmstxt.org) — AI asistanlarına sitenin özetini ve
 * kanonik sayfalarını verir. Yalnız yayındaki onaylı metinlerden üretilir.
 */
export function llmsIndex(site: URL) {
  const u = (p: string) => new URL(p, site).href;
  return `# ShopiLens

> ${organization.description}

ShopiLens Türkiye'deki satıcılar için Türkçe bir e-ticaret platformudur. Bu dosya sitenin kanonik sayfalarını listeler. Tüm sayfa metinlerinin düz metin hâli: ${u('/llms-full.txt')}

## Platform

${platformPages.map((p) => `- [${p.navLabel}](${u(platformPath(p.slug))}): ${p.intro}`).join('\n')}

## Entegrasyonlar

- [${integrationsDirectory.h1.replace(/\.$/, '')}](${u(integrationsDirectory.path)}): ${integrationsDirectory.intro}

## Sık sorulan sorular

${home.plans.faq.map((f) => `- ${f.q} ${f.a}`).join('\n')}

## Optional

- [Ana sayfa](${u('/tr/')}): ${home.hero.intro}
`;
}

const sections = [
  { title: importSection.title, body: importSection.lead },
  { title: seoSection.title, body: seoSection.body },
];

export function llmsFull(site: URL) {
  const u = (p: string) => new URL(p, site).href;
  const parts: string[] = [];
  parts.push(`# ShopiLens\n\n> ${organization.description}\n\nKaynak: ${u('/tr/')}`);
  parts.push(
    `## ${home.hero.title}\n\nURL: ${u('/tr/')}\n\n${home.hero.intro}\n\n` +
      [
        { title: home.channels.title, body: `${home.channels.intro} Kanallar: ${home.channels.items.map((c) => c.name).join(', ')}.` },
        { title: home.orders.title.join(' '), body: home.orders.body },
        { title: home.themes.title, body: home.themes.body },
        ...sections,
      ].map((f) => `### ${f.title}\n\n${f.body}`).join('\n\n') +
      `\n\n### ${home.closing.title}\n\n${home.closing.body}\n\n### Sık sorulan sorular\n\n` +
      home.plans.faq.map((f) => `**${f.q}**\n${f.a}`).join('\n\n'),
  );
  for (const p of platformPages) {
    parts.push(
      `## ${p.navLabel}: ${p.h1}\n\nURL: ${u(platformPath(p.slug))}\n\n${p.intro}\n\n` +
        p.sections.map((s) => `### ${s.title}\n\n${s.body}`).join('\n\n'),
    );
  }
  parts.push(
    `## Entegrasyon dizini: ${integrationsDirectory.h1}\n\nURL: ${u(integrationsDirectory.path)}\n\n${integrationsDirectory.intro}\n\nKategoriler: ${integrationCategories.map((c) => c.label).join(', ')}.` +
      (providers.length
        ? '\n\n' + providers.map((pr) => `- ${pr.name} (${pr.category}): ${pr.operations.join(', ')}`).join('\n')
        : ''),
  );
  return parts.join('\n\n---\n\n') + '\n';
}
