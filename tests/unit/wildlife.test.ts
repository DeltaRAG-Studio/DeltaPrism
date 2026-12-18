import { expect, test } from 'vitest'
import { daylight, night } from '../../src/components/home/ocean-life'

test('night adds jellyfish and manta rays to the daytime pool', () => {
  expect(daylight).toEqual(['fish', 'whale', 'shrimp'])
  expect(night).toEqual([...daylight, 'jelly','manta'])
})

test('only fish and manta rays can currently spawn',async()=>{
  const {activeSpecies}=await import('../../src/components/home/ocean-life')
  expect(activeSpecies(false)).toEqual(['fish'])
  expect(activeSpecies(true)).toEqual(['fish','manta'])
})
