import { expect, test } from 'vitest'
import { getDeltaprismChangelog, getSnapshotChangelog, parseChangelogMarkdown } from '../../src/lib/changelog'

test('bundled DeltaRAG Studio changelog snapshot includes the current release', () => {
  const released = getSnapshotChangelog().filter(entry => entry.released)
  expect(released[0]?.id).toBe('v0.3.8')
  expect(released.some(entry => entry.id === 'v0.3.5')).toBe(true)
})

test('bundled DeltaPrism changelog snapshot includes the current release', () => {
  const released = getDeltaprismChangelog().filter(entry => entry.released)
  expect(released[0]?.id).toBe('v0.1.3')
  expect(released[0]?.date).toBe('2026-12-19')
  expect(released.some(entry => entry.id === 'v0.1.2')).toBe(true)
})

test('changelog parser accepts em dash dates and repository-specific links', () => {
  const entries = parseChangelogMarkdown(
    '## v1.2.3 — 2026-12-19\n\n### Added\n\n- See [upgrade](deploy/upgrade.sql) and `code`.\n',
    'https://github.com/Deltropy/DeltaPrism/blob/main/',
  )
  expect(entries).toHaveLength(1)
  expect(entries[0]).toMatchObject({ name: '1.2.3', date: '2026-12-19', released: true, id: 'v1.2.3' })
  expect(entries[0].bodyHtml).toContain('https://github.com/Deltropy/DeltaPrism/blob/main/deploy/upgrade.sql')
  expect(entries[0].bodyHtml).toContain('<code>code</code>')
})
