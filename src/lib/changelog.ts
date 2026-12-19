import fs from 'node:fs'
import path from 'node:path'
import { CHANGELOG_PRODUCTS, type ChangelogProduct } from '@/config/changelogs'
import { parseChangelogMarkdown, type ChangelogEntry } from './changelog-parser'

export type { ChangelogEntry }
export { CHANGELOG_PRODUCTS, type ChangelogProduct }
export { parseChangelogMarkdown }

function readChangelog(fileName: string, linkBase: string): ChangelogEntry[] {
  const filePath = path.join(process.cwd(), 'content', 'changelog', fileName)
  if (!fs.existsSync(filePath)) return []
  return parseChangelogMarkdown(fs.readFileSync(filePath, 'utf8'), linkBase)
}

export function getProductChangelog(product: ChangelogProduct): ChangelogEntry[] {
  return readChangelog(product.snapshot, product.linkBase)
}

export function getSnapshotChangelog(): ChangelogEntry[] {
  return getProductChangelog(CHANGELOG_PRODUCTS[0])
}

export function getDeltaseedChangelog(): ChangelogEntry[] {
  return getProductChangelog(CHANGELOG_PRODUCTS[1])
}

export function getDeltaprismChangelog(): ChangelogEntry[] {
  return getProductChangelog(CHANGELOG_PRODUCTS[2])
}
