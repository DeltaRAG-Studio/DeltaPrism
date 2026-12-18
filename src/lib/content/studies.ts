import { studioName } from '../product-name'
import fs from 'node:fs'
import path from 'node:path'
import { STUDY_SLUGS, type StudyData } from './studies-meta'

export * from './studies-meta'

const STUDIES_DIR = path.join(process.cwd(), 'content', 'studies')

export function getAllStudies(): StudyData[] {
  return STUDY_SLUGS.map((slug) => getStudyData(slug)).filter((s): s is StudyData => s !== null)
}

export function getStudyData(slug: string): StudyData | null {
  const filePath = path.join(STUDIES_DIR, `${slug}.json`)
  if (!fs.existsSync(filePath)) return null
  return JSON.parse(fs.readFileSync(filePath, 'utf8'), (_, value) =>
    typeof value === 'string' ? studioName(value) : value,
  ) as StudyData
}
