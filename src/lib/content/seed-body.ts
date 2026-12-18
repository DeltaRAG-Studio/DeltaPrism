import type { EditorialPost } from './posts'

export function seedBody(post: EditorialPost, language: 'en' | 'zh') {
  const block = { version: 1, direction: 'ltr' as const, format: '' as const, indent: 0 }
  const children = (text: string) => [{
    type: 'text', version: 1, detail: 0, format: 0, mode: 'normal', style: '', text,
  }]
  return {
    root: {
      ...block, type: 'root',
      children: post.sections.flatMap(section => [
        { ...block, type: 'heading', tag: 'h2', children: children(section.heading[language]) },
        ...section.paragraphs[language].map(text => ({
          ...block, type: 'paragraph', textFormat: 0, textStyle: '', children: children(text),
        })),
      ]),
    },
  }
}
