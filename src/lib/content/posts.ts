import type { Locale } from '@/lib/i18n'
import { BLOG_CATEGORIES, type BlogCategorySlug } from '@/config/site'

export type PostCategory = BlogCategorySlug

export interface EditorialPost {
  backlinks?: Array<Pick<EditorialPost,'slug'|'title'>>
  embeds?: Array<{ url:string; mime?:string; alt?:string; excerpt?:{en:string;zh:string} }>
  markdown?: Partial<Record<Locale, string | null>>
  coverStyle?: import('@/payload-types').Post['coverStyle']
  cover?: string | null
  body?: Partial<Record<Locale, import('@/payload-types').Post['body']>> | null
  slug: string
  category: PostCategory
  publishedAt: string
  readingMinutes: number
  featured?: boolean
  author: string
  tags: string[]
  accentHue: number
  title: { en: string; zh: string }
  excerpt: { en: string; zh: string }
  sections: Array<{
    heading: { en: string; zh: string }
    paragraphs: { en: string[]; zh: string[] }
  }>
  relatedStudy?: string
}

export function getCategoryLabel(locale: Locale, slug: 'all' | PostCategory): string {
  if (slug === 'all') {
    const allMap: Record<Locale, string> = {
      en: 'All',
      'zh-CN': '全部',
      'zh-TW': '全部',
      ja: 'すべて',
      de: 'Alle',
      fr: 'Tout',
      es: 'Todo',
    }
    return allMap[locale]
  }
  const found = BLOG_CATEGORIES.find((c) => c.slug === slug)
  return found ? found.labels[locale] : slug
}

export const EDITORIAL_POSTS: EditorialPost[] = [
  {
    slug: 'introducing-deltropy-and-deltaprism',
    category: 'organization',
    publishedAt: '2026-12-17',
    readingMinutes: 4,
    featured: true,
    author: 'Deltropy',
    tags: ['Deltropy', 'DeltaPrism', 'DeltaRAG Studio', 'Open Source'],
    accentHue: 224,
    title: {
      en: 'Introducing Deltropy & DeltaPrism: Building Open Tools for Evolving Knowledge',
      zh: '正式介绍 Deltropy 与 DeltaPrism：面向演进式知识的开源基础设施',
    },
    excerpt: {
      en: 'Deltropy is our home for open research and developer tools — starting with DeltaRAG Studio, DeltaRAG-CLI and our full-stack TypeScript web platform DeltaPrism.',
      zh: 'Deltropy 是我们专注开放研究与开发者工具的组织，旗下产品包括 DeltaRAG Studio、DeltaRAG-CLI 和开源官网平台 DeltaPrism。',
    },
    sections: [
      {
        heading: {
          en: 'Why Deltropy',
          zh: '为什么成立 Deltropy',
        },
        paragraphs: {
          en: [
            'Real-world documents — contracts, technical standards, policies, and research manuals — never stand still. Yet most retrieval stacks treat knowledge as a static snapshot.',
            'Deltropy focuses on building transparent, reproducible, and self-hostable software that keeps pace with change, starting with DeltaRAG Studio and DeltaRAG-CLI.',
          ],
          zh: [
            '真实世界里的合同、技术标准、合规政策与工程手册都在持续修订，而大多数检索系统仍把知识当作静止的一次性快照来处理。',
            'Deltropy 致力于打造透明、可复现、可自托管的开源软件，让知识系统真正跟得上变化——从 DeltaRAG Studio 与 DeltaRAG-CLI 出发。',
          ],
        },
      },
      {
        heading: {
          en: 'Open-sourcing DeltaPrism',
          zh: '同步开源 DeltaPrism 官网平台',
        },
        paragraphs: {
          en: [
            'DeltaPrism powers deltropy.org with Next.js 16, embedded Payload CMS 3, PostgreSQL, Git/MDX research hubs, and Apple-style sticky 3D scroll stages — all in one Docker Compose stack.',
            'Anyone can fork DeltaPrism to launch a multi-language product site, research hub, and multi-channel feed engine in minutes.',
          ],
          zh: [
            'DeltaPrism 基于 Next.js 16、内嵌式 Payload CMS 3、PostgreSQL、Git/MDX 研究中心与 Apple 级粘性 3D 滚动舞台构建，仅需一个 Docker Compose 即可自托管部署。',
            '任何团队都可以直接复用 DeltaPrism，快速搭建具备多语言、博客、研究中心与多渠道推送能力的高定官网。',
          ],
        },
      },
    ],
  },
  {
    slug: 'deltarag-studio-and-cli',
    category: 'product',
    publishedAt: '2026-12-16',
    readingMinutes: 4,
    author: 'Deltropy Product',
    tags: ['DeltaRAG Studio', 'DeltaRAG-CLI', 'pip install deltarag'],
    accentHue: 196,
    title: {
      en: 'Working with DeltaRAG Studio and DeltaRAG-CLI',
      zh: '用 DeltaRAG Studio 审阅文档，用 DeltaRAG-CLI 自动同步',
    },
    excerpt: {
      en: 'Use DeltaRAG Studio for interactive visual inspection and team workflows, or install DeltaRAG-CLI with `pip install deltarag` for terminal automation and CI pipelines.',
      zh: '需要团队可视化审阅与引文核验时用 DeltaRAG Studio；需要在终端、脚本或 CI 流水线中自动化接入时，一条 `pip install deltarag` 即可启用 DeltaRAG-CLI。',
    },
    sections: [
      {
        heading: {
          en: 'DeltaRAG Studio for visual citation verification',
          zh: 'DeltaRAG Studio：可视化检索与证据定位',
        },
        paragraphs: {
          en: [
            'DeltaRAG Studio ships as a self-hosted Docker container (and hosted preview at app.deltarag.org), giving teams an immediate workspace to ingest revised PDFs, inspect page/region citations, and query historical snapshots.',
          ],
          zh: [
            'DeltaRAG Studio 提供开箱即用的 Docker 自托管镜像与在线预览（app.deltarag.org），让团队直观完成多版本 PDF 入库、精确区域引文核对与历史日期回溯查询。',
          ],
        },
      },
      {
        heading: {
          en: 'DeltaRAG-CLI for developers and automated pipelines',
          zh: 'DeltaRAG-CLI：一行 pip 安装，无缝融入工程流',
        },
        paragraphs: {
          en: [
            'Install directly via `pip install deltarag`. DeltaRAG-CLI exposes incremental ingestion, revision diffing, and point-in-time retrieval directly from the command line so you can wire version-aware RAG into local scripts, Git hooks, and CI jobs.',
          ],
          zh: [
            '只需执行 `pip install deltarag` 即可安装。DeltaRAG-CLI 将增量入库、版本差分与指定日期查询封装为简洁命令，方便嵌入本地脚本、Git Hook 与 CI 流水线。',
          ],
        },
      },
    ],
  },
  {
    slug: 'citation-drift-across-revisions',
    category: 'research',
    publishedAt: '2026-12-12',
    readingMinutes: 6,
    author: 'Deltropy Research',
    tags: ['Exp 09', 'Citation Drift', 'Incremental Indexing'],
    accentHue: 252,
    relatedStudy: '/experiments/exp9',
    title: {
      en: '96.44% Citation Drift: What Happens When Documents Are Revised',
      zh: '96.44% 的引用漂移：文档修订后，旧索引为何悄悄失效？',
    },
    excerpt: {
      en: 'Across 2,551 pages of real-world revisions (ICH, NIST SP 800-63, NIST SP 800-53, RISC-V), 6,769 of 7,019 reused passages changed page or section.',
      zh: '在 2,551 页真实修订语料（ICH、NIST SP 800-63/53、RISC-V）中，7,019 个精确复用文本块有 6,769 个改变了页码或章节。',
    },
    sections: [
      {
        heading: {
          en: 'Drift is binary, not proportional',
          zh: '引用漂移接近二值现象，而非线性比例',
        },
        paragraphs: {
          en: [
            'In our four-family revision corpus, three renumbered standards experienced 99.98% to 100% citation drift among reused chunks, whereas the ICH errata that preserved pagination drifted by 26.55%.',
            'What drives citation drift is not how many words changed, but whether the revision shifted pagination or section numbering.',
          ],
          zh: [
            '在四族真实修订语料里，三个发生重编号的标准文档复用块漂移率高达 99.98%–100%，而保持原页码的 ICH 勘误仅为 26.55%。',
            '决定引用是否漂移的关键不是“改了多少字”，而是这次修订是否引发了页码或章节重排。',
          ],
        },
      },
    ],
  },
  {
    slug: 'point-in-time-retrieval-snapshots',
    category: 'science',
    publishedAt: '2026-12-13',
    readingMinutes: 5,
    author: 'Deltropy Science',
    tags: ['Exp 10', 'Bi-Temporal', 'Auditability'],
    accentHue: 175,
    relatedStudy: '/experiments/exp10',
    title: {
      en: 'Bi-Temporal Knowledge: Point-in-Time Retrieval Without Future Leaks',
      zh: '双时态知识检索：如何在指定日期精准回溯且零未来泄漏？',
    },
    excerpt: {
      en: 'How DeltaRAG Studio enforces strict temporal boundaries — achieving 143/143 first-rank hits and 19/19 clean empty responses for unrecorded dates.',
      zh: 'DeltaRAG Studio 如何在给定历史日期下严格执行时间边界：143/143 首位命中，19/19 未收录问题零幻觉返回空结果。',
    },
    sections: [
      {
        heading: {
          en: 'Effective date vs. publication history',
          zh: '生效时间与收录历史的双重约束',
        },
        paragraphs: {
          en: [
            'Answering "what rule applied on April 1?" requires filtering out both expired provisions and amendments that were only enacted later in July.',
            'In Exp 10, across two embedding models and three full rebuilds each, DeltaRAG Studio ranked all 143 available targets first with 0/79 future leaks and 0/60 expired leaks.',
          ],
          zh: [
            '回答“4 月 1 日当时适用哪条条款”，必须同时排除已经废止的旧规以及 7 月才生效的新修正案。',
            '在 Exp 10 中，两个模型各经历三次完整重建，DeltaRAG Studio 在 143 道可回答题上全部首位命中，未来版本泄漏 0/79，过期版本泄漏 0/60。',
          ],
        },
      },
    ],
  },
  {
    slug: 'region-level-multimodal-citations',
    category: 'research',
    publishedAt: '2026-12-06',
    readingMinutes: 5,
    author: 'Deltropy Research',
    tags: ['Exp 03', 'Docling', 'Multimodal RAG'],
    accentHue: 205,
    relatedStudy: '/experiments/exp3',
    title: {
      en: 'Beyond Whole Pages: +65.74 pp Region Hit Rate with Docling Crops',
      zh: '超越整页检索：Docling 区域裁切如何将证据定位提升 65.74 个百分点',
    },
    excerpt: {
      en: 'Returning the right PDF page still leaves readers scanning dense layouts. Cropping structured regions dramatically improves exact visual citation accuracy.',
      zh: '找到正确的 PDF 页码仍需要读者在密密麻麻的版面里肉眼寻找；按结构区域裁切并重排，可大幅提升精确证据定位率。',
    },
    sections: [
      {
        heading: {
          en: 'Why page-level retrieval hits a ceiling',
          zh: '为什么整页检索存在明显天花板',
        },
        paragraphs: {
          en: [
            'Across 216 multimodal questions on nine PDFs, whole-page retrieval achieved 78.55% page recall but only 3.70% exact region Hit@4.',
            'By extracting layout regions with Docling and reranking eight candidate crops, region Hit@4 jumped to 69.44% (+65.74 pp) while page recall also climbed to 85.11%.',
          ],
          zh: [
            '在 9 份 PDF、216 道多模态问题上，整页检索的页面召回率为 78.55%，但精确区域 Hit@4 仅有 3.70%。',
            '引入 Docling 版面区域裁切并对 8 个候选进行重排后，区域 Hit@4 跃升至 69.44%（+65.74 个百分点），同时页面召回率也提高至 85.11%。',
          ],
        },
      },
    ],
  },
]

export function getAllEditorialPosts(): EditorialPost[] {
  return EDITORIAL_POSTS.filter((p) => {
    const cat = BLOG_CATEGORIES.find((c) => c.slug === p.category)
    return cat ? cat.enabled : true
  })
}

export function getEditorialPost(slug: string): EditorialPost | null {
  return EDITORIAL_POSTS.find((p) => p.slug === slug) ?? null
}

export function pickPostLocale(locale: Locale): 'zh' | 'en' {
  return locale.startsWith('zh') ? 'zh' : 'en'
}
