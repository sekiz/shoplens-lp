import { organization } from '@/data/seo';

/** schema.org JSON-LD yardımcıları. Tüm düğümler @id ile birbirine bağlanır. */
export const ids = (site: URL) => ({
  org: new URL('/#organization', site).href,
  website: new URL('/#website', site).href,
  software: new URL('/#software', site).href,
});

export function organizationNode(site: URL) {
  return {
    '@type': 'Organization',
    '@id': ids(site).org,
    name: organization.name,
    ...(organization.legalName ? { legalName: organization.legalName } : {}),
    url: new URL('/tr/', site).href,
    logo: { '@type': 'ImageObject', url: new URL(organization.logoPath, site).href, width: 512, height: 512 },
    description: organization.description,
    ...(organization.sameAs.length ? { sameAs: organization.sameAs } : {}),
    ...(organization.contactEmail
      ? { contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: organization.contactEmail, availableLanguage: ['tr'] } }
      : {}),
  };
}

export function websiteNode(site: URL) {
  return {
    '@type': 'WebSite',
    '@id': ids(site).website,
    url: new URL('/tr/', site).href,
    name: 'ShopiLens',
    inLanguage: 'tr-TR',
    publisher: { '@id': ids(site).org },
  };
}

/** Ürünün kendisi. Fiyat teyit edilmediği için offers eklenmez. */
export function softwareNode(site: URL) {
  return {
    '@type': 'SoftwareApplication',
    '@id': ids(site).software,
    name: 'ShopiLens',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'E-ticaret platformu',
    operatingSystem: 'Web',
    inLanguage: 'tr-TR',
    description: organization.description,
    url: new URL('/tr/', site).href,
    publisher: { '@id': ids(site).org },
    featureList: [
      'Temalarla e-ticaret sitesi kurma',
      'Excel (XLSX) ve CSV ile ürün aktarımı, önizleme ve alan eşleştirme',
      'Pazaryeri, kargo, e-fatura ve ödeme entegrasyonları',
      'Sipariş ve stok yönetimi',
      'Satış ve finans özetleri, sipariş dışa aktarma',
      'Tema SEO denetimi, site haritası, canonical ve yapısal veri',
      'MCP ve CLI ile özel tema geliştirme',
    ],
  };
}

export interface Crumb { name: string; path: string }

export function breadcrumbNode(site: URL, url: URL, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url.href}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: new URL(c.path, site).href,
    })),
  };
}

export function webPageNode(site: URL, url: URL, name: string, description: string, hasBreadcrumb: boolean) {
  return {
    '@type': 'WebPage',
    '@id': `${url.href}#webpage`,
    url: url.href,
    name,
    ...(description ? { description } : {}),
    inLanguage: 'tr-TR',
    isPartOf: { '@id': ids(site).website },
    about: { '@id': ids(site).software },
    ...(hasBreadcrumb ? { breadcrumb: { '@id': `${url.href}#breadcrumb` } } : {}),
  };
}

export function faqNode(url: URL, items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${url.href}#faq`,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function blogPostingNode(site: URL, url: URL, post: { title: string; description: string; pubDate: Date; updatedDate?: Date; tags: string[]; category: string; words: number; image: string }) {
  return {
    '@type': 'BlogPosting',
    '@id': `${url.href}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.pubDate.toISOString(),
    dateModified: (post.updatedDate ?? post.pubDate).toISOString(),
    inLanguage: 'tr-TR',
    articleSection: post.category,
    keywords: post.tags.join(', '),
    wordCount: post.words,
    image: new URL(post.image, site).href,
    mainEntityOfPage: { '@id': `${url.href}#webpage` },
    author: { '@id': ids(site).org },
    publisher: { '@id': ids(site).org },
    isPartOf: { '@id': new URL('/tr/blog/#blog', site).href },
  };
}

export function blogNode(site: URL, name: string, description: string, posts: { title: string; path: string }[]) {
  const url = new URL('/tr/blog/', site);
  return {
    '@type': 'Blog',
    '@id': `${url.href}#blog`,
    url: url.href,
    name,
    description,
    inLanguage: 'tr-TR',
    publisher: { '@id': ids(site).org },
    blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: new URL(p.path, site).href })),
  };
}
