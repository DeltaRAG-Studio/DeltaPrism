import fs from 'node:fs'
import path from 'node:path'
import { parseChangelogMarkdown, type ChangelogEntry } from './changelog-parser'

export type { ChangelogEntry }
export { parseChangelogMarkdown }

export function getSnapshotChangelog(): ChangelogEntry[] {
  const filePath = path.join(process.cwd(), 'content', 'changelog', 'snapshot.md')
  if (!fs.existsSync(filePath)) return []
  return parseChangelogMarkdown(fs.readFileSync(filePath, 'utf8'))
}
