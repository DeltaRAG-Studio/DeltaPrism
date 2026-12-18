import type { Locale } from '@/lib/i18n'

export const heroText: Record<Locale, [string,string,string,string]> = {
  en: ['Engineering for an evolving world.', 'Observe the world. Preserve its changes. Understand what comes next.', 'Briefing', 'Latest briefing'],
  'zh-CN': ['为不断演变的世界而构建。','观察世界，留住变化，理解未来。','向下浏览资讯','最新资讯'],
  'zh-TW': ['為持續演變的世界而建。','觀察世界，記錄變化，理解未來。','向下瀏覽資訊','最新資訊'],
  ja: ['変わりゆく世界のための技術。','世界を観察し、変化を記録し、その先を読み解く。','ニュースへ','最新情報'],
  de: ['Technik für eine Welt im Wandel.', 'Die Welt beobachten. Veränderungen festhalten. Verstehen, was kommt.', 'Aktuelles', 'Neuigkeiten'],
  fr: ['Concevoir pour un monde en mouvement.', 'Observer le monde. Garder la trace des changements. Comprendre la suite.', 'Actualités','Dernières nouvelles'],
  es: ['Ingeniería para un mundo en evolución.', 'Observar el mundo. Registrar sus cambios. Entender lo que viene.', 'Noticias','Últimas noticias'],
}
