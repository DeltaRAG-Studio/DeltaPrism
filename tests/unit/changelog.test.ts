import { expect, test } from 'vitest'
import { getSnapshotChangelog } from '../../src/lib/changelog'

test('bundled DeltaRAG Studio changelog snapshot includes the current release', () => {
  const released = getSnapshotChangelog().filter(entry => entry.released)
  expect(released[0]?.id).toBe('v0.3.8')
  expect(released.some(entry => entry.id === 'v0.3.5')).toBe(true)
})
