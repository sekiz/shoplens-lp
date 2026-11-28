import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export const blogMeta = {
  path: '/tr/blog/',
  title: 'Blog',
  seo: {
    title: 'ShopiLens Blog: e-ticaret, pazaryeri ve entegrasyon rehberleri',
    description:
      'E-ticaret sitesi kurma, pazaryeri, kargo ve e-fatura entegrasyonları, site hızı, MCP ile tema geliştirme ve yapay zekâ aramaları üzerine 2027 rehberleri.',
  },
  h1: 'E-ticaret rehberleri',
  intro:
    'Mağazanı kurarken ve büyütürken karşına çıkan soruların yanıtları: pazaryerleri, kargo ve fatura bağlantıları, site hızı, tema geliştirme ve arama görünürlüğü.',
  author: 'ShopiLens Ekibi',
};

export const postPath = (post: Post) => `/tr/blog/${post.id}/`;

/** Yayındaki yazılar, yeniden eskiye. Aynı tarihte başlığa göre sıralanır. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.data.title.localeCompare(b.data.title, 'tr'),
  );
}

/** Okuma süresi: dakikada ~200 sözcük */
export const readingMinutes = (body: string | undefined) =>
  Math.max(1, Math.round((body ?? '').trim().split(/\s+/).length / 200));

export const formatDate = (d: Date) =>
  d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const categorySlug = (c: string) =>
  c.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-');
