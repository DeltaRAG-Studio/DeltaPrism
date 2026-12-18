import type { Locale } from '@/lib/i18n'

export type BlogCategorySlug = 'product' | 'organization' | 'science' | 'research' | 'publication'

export interface BlogCategoryConfig {
  slug: BlogCategorySlug
  enabled: boolean
  labels: Record<Locale, string>
}

export const BLOG_CATEGORIES: BlogCategoryConfig[] = [
  {
    slug: 'product',
    enabled: true,
    labels: {
      en: 'Product',
      'zh-CN': '产品',
      'zh-TW': '產品',
      ja: 'プロダクト',
      de: 'Produkt',
      fr: 'Produit',
      es: 'Producto',
    },
  },
  {
    slug: 'organization',
    enabled: true,
    labels: {
      en: 'Organization',
      'zh-CN': '组织',
      'zh-TW': '組織',
      ja: '組織',
      de: 'Organisation',
      fr: 'Organisation',
      es: 'Organización',
    },
  },
  {
    slug: 'science',
    enabled: true,
    labels: {
      en: 'Science',
      'zh-CN': '科学',
      'zh-TW': '科學',
      ja: 'サイエンス',
      de: 'Wissenschaft',
      fr: 'Science',
      es: 'Ciencia',
    },
  },
  {
    slug: 'research',
    enabled: true,
    labels: {
      en: 'Research',
      'zh-CN': '研究',
      'zh-TW': '研究',
      ja: '研究',
      de: 'Forschung',
      fr: 'Recherche',
      es: 'Investigación',
    },
  },
  {
    slug: 'publication',
    enabled: false, // Disabled for now; flip to true to enable Publication category
    labels: {
      en: 'Publication',
      'zh-CN': '论文与出版',
      'zh-TW': '論文與出版',
      ja: '論文・出版',
      de: 'Publikationen',
      fr: 'Publications',
      es: 'Publicaciones',
    },
  },
]

export const ENABLED_BLOG_CATEGORIES = BLOG_CATEGORIES.filter((c) => c.enabled)
