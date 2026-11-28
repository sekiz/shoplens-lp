/** Bir buton/bağlantı. href null ise bağlantı henüz ürün ekibinden gelmemiştir. */
export interface Cta {
  label: string;
  href: string | null;
  /** href hazır değilken gösterilecek alternatif eylem. */
  fallback?: Cta;
}

export interface NavLink {
  label: string;
  href: string | null;
}

export interface NavGroup {
  label: string;
  href?: string;
  children: NavLink[];
}

export interface ContentSection {
  title: string;
  body: string;
}

/** Ziyaretçiye gösterilmeyen editoryal talimat. */
export type EditorNote = string;

export interface Seo {
  title: string;
  description: string;
}
