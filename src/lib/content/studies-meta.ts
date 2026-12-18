import type { Locale } from '@/lib/i18n'

export type StudyGroupKey = 'maintenance' | 'retrieval' | 'historyGroup' | 'evidenceGroup'

export interface StudySummary {
  method: string
  finding: string
  limit: string
}

export interface StudyMetric {
  label: string
  value: number
  suffix: string
  max: number
}

export interface StudyAnalysisLocalized {
  heading: string
  note: string
  headers: string[]
  rows: Array<Array<string | number>>
}

export interface StudyData {
  id: number
  slug: string
  code: string
  group: StudyGroupKey
  reportUrl: string
  titles: Record<Locale, string>
  summaries: Record<Locale, StudySummary>
  metricsUnit: string
  metrics: StudyMetric[]
  analysis:
    | { localized: Record<Locale, StudyAnalysisLocalized> }
    | { headers: string[]; rows: Array<Array<string | number>> }
  paperZh: string
  paperEn: string
}

export const STUDY_SLUGS = [
  'stage0',
  'exp1',
  'exp2',
  'exp3',
  'exp4',
  'exp5',
  'exp6',
  'exp7',
  'exp8',
  'exp9',
  'exp10',
] as const

export const STUDY_GROUP_LABELS: Record<Locale, Record<StudyGroupKey, string>> = {
  en: {
    maintenance: 'Maintenance and scale',
    retrieval: 'Retrieval and multimodality',
    historyGroup: 'Version history',
    evidenceGroup: 'Evidence quality',
  },
  'zh-CN': {
    maintenance: '增量维护与系统性能',
    retrieval: '检索质量与多模态理解',
    historyGroup: '版本演化与时间一致性',
    evidenceGroup: '证据可靠性与评测',
  },
  'zh-TW': {
    maintenance: '增量維護與系統效能',
    retrieval: '檢索品質與多模態理解',
    historyGroup: '版本演進與時間一致性',
    evidenceGroup: '證據可靠性與評測',
  },
  ja: {
    maintenance: '更新と性能',
    retrieval: '検索とマルチモーダル処理',
    historyGroup: '版と時点',
    evidenceGroup: '根拠の信頼性',
  },
  de: {
    maintenance: 'Wartung und Skalierung',
    retrieval: 'Suche und Bilddaten',
    historyGroup: 'Versionsverlauf',
    evidenceGroup: 'Belegqualität',
  },
  fr: {
    maintenance: 'Maintenance et échelle',
    retrieval: 'Recherche multimodale',
    historyGroup: 'Historique des versions',
    evidenceGroup: 'Fiabilité des preuves',
  },
  es: {
    maintenance: 'Mantenimiento y escala',
    retrieval: 'Búsqueda multimodal',
    historyGroup: 'Historial de versiones',
    evidenceGroup: 'Fiabilidad de las fuentes',
  },
}

export const STUDY_UI_LABELS: Record<
  Locale,
  {
    scope: string
    results: string
    analysis: string
    limits: string
    full: string
    contents: string
  }
> = {
  en: { scope: 'Scope', results: 'Results', analysis: 'Analysis', limits: 'Limitations', full: 'Full report', contents: 'On this page' },
  'zh-CN': { scope: '实验设计', results: '实测结果', analysis: '数据分析', limits: '适用边界', full: '完整报告', contents: '本页目录' },
  'zh-TW': { scope: '實驗設計', results: '實測結果', analysis: '資料分析', limits: '適用範圍', full: '完整報告', contents: '本頁目錄' },
  ja: { scope: '実験設計', results: '結果', analysis: '分析', limits: '制約', full: '報告書全文', contents: '目次' },
  de: { scope: 'Versuchsaufbau', results: 'Ergebnisse', analysis: 'Analyse', limits: 'Grenzen', full: 'Vollbericht', contents: 'Inhalt' },
  fr: { scope: 'Protocole', results: 'Résultats', analysis: 'Analyse', limits: 'Limites', full: 'Rapport complet', contents: 'Sommaire' },
  es: { scope: 'Diseño', results: 'Resultados', analysis: 'Análisis', limits: 'Límites', full: 'Informe completo', contents: 'Índice' },
}
