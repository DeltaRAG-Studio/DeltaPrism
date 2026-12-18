import { test, expect } from 'vitest'
import { studioName } from '../../src/lib/product-name'
import { ENABLED_NAV_GROUPS } from '../../src/config/site'

test('normalize historical display names while retaining technical identifiers', () => {
  const technical = 'DeltaRAG-CLI https://github.com/DeltaRAG-Studio/DeltaRAG <code>DeltaRAG</code>'
  expect(studioName(`Studio / DeltaRAG / DeltaRAG Studio / ${technical}`))
    .toBe(`DeltaRAG Studio / DeltaRAG Studio / DeltaRAG Studio / ${technical}`)
})

test('navigation keeps installation commands in the guide', () => {
  expect(JSON.stringify(ENABLED_NAV_GROUPS)).not.toMatch(/pip install|旗舰|flagship/i)
})
