import { copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
copyFileSync(`${root}CHANGELOG.md`, `${root}content/changelog/deltaprism.md`)
console.log('Synced CHANGELOG.md -> content/changelog/deltaprism.md')
