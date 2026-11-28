import type { PageContent } from './schema';
import { pages as platform } from './platform';
import { pages as integrations } from './integrations';
import { pages as themes } from './themes';
import { pages as commercial } from './commercial';
import { pages as resources } from './resources';

/** Tüm içerik sayfaları. Rota: src/pages/tr/[...page].astro */
export const contentPages: PageContent[] = [...platform, ...integrations, ...themes, ...commercial, ...resources];
export const contentPaths = contentPages.map((p) => p.path);
export const findPage = (path: string) => contentPages.find((p) => p.path === path);
