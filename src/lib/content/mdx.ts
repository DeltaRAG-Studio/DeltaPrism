import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

export interface StudyMeta {
  slug: string
  code: string
  title: string
  group: string
  summary?: string
  date?: string
}

export interface StudyDocument {
  meta: StudyMeta
  content: string
}

const STUDIES_DIR = path.join(process.cwd(), 'content', 'studies')

export function listStudies(): StudyMeta[] {
  if (!fs.existsSync(STUDIES_DIR)) return []
  const entries = fs.readdirSync(STUDIES_DIR).filter((f) => f.endsWith('.mdx'))
  return entries
    .map((file) => {
      const slug = file.replace(/\.mdx$/, '')
      const raw = fs.readFileSync(path.join(STUDIES_DIR, file), 'utf8')
      const { data } = matter(raw)
      return {
        slug,
        code: String(data.code ?? slug),
        title: String(data.title ?? slug),
        group: String(data.group ?? 'research'),
        summary: data.summary ? String(data.summary) : undefined,
        date: data.date ? String(data.date) : undefined,
      }
    })
    .sort((a, b) => a.slug.localeCompare(b.slug))
}

export function getStudyBySlug(slug: string): StudyDocument | null {
  const filePath = path.join(STUDIES_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  return {
    meta: {
      slug,
      code: String(data.code ?? slug),
      title: String(data.title ?? slug),
      group: String(data.group ?? 'research'),
      summary: data.summary ? String(data.summary) : undefined,
      date: data.date ? String(data.date) : undefined,
    },
    content,
  }
}
