import fs from 'node:fs'
import path from 'node:path'
import { parseChangelogMarkdown, type ChangelogEntry } from './changelog-parser'

export type { ChangelogEntry }
export { parseChangelogMarkdown }

const STUDIO_LINK_BASE = 'https://github.com/Deltropy/DeltaRAG-Studio/blob/main/'
const PRISM_LINK_BASE = 'https://github.com/Deltropy/DeltaPrism/blob/main/'

function readChangelog(fileName: string, linkBase: string): ChangelogEntry[] {
  const filePath = path.join(process.cwd(), 'content', 'changelog', fileName)
  if (!fs.existsSync(filePath)) return []
  return parseChangelogMarkdown(fs.readFileSync(filePath, 'utf8'), linkBase)
}

export function getSnapshotChangelog(): ChangelogEntry[] {
  return readChangelog('snapshot.md', STUDIO_LINK_BASE)
}

export function getDeltaprismChangelog(): ChangelogEntry[] {
  return readChangelog('deltaprism.md', PRISM_LINK_BASE)
}
