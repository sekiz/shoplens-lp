import type { Cta, NavLink } from '@/data/types';
import { launch, links } from '@/data/links';

/** href'i hazır olan eylemi döndürür; yoksa fallback'e düşer, o da yoksa null. */
export function resolveCta(cta: Cta | undefined): { label: string; href: string } | null {
  if (!cta) return null;
  if (cta.href) return { label: cta.label, href: cta.href };
  return cta.fallback ? resolveCta(cta.fallback) : null;
}

export function isLive(link: NavLink): link is { label: string; href: string } {
  return Boolean(link.href);
}

/** Lansman kararına göre ana dönüşüm eylemi. */
export function primaryCta(): { label: string; href: string } {
  if (launch.openSignup && links.signup) return { label: 'Mağazanı oluştur', href: links.signup };
  return { label: 'Demo talep et', href: '/tr/demo/' };
}

export const isExternal = (href: string) => /^https?:\/\//.test(href);
