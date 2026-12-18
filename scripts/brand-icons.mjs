import sharp from 'sharp'
import { readFile, writeFile } from 'node:fs/promises'

const artwork = await readFile('public/logo.svg', 'utf8')
const wordmark = await readFile('docs/brand/wordmark.svg', 'utf8')
const inner = svg => svg.slice(svg.indexOf('>') + 1, svg.lastIndexOf('</svg>'))
const lockup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="554 73 420 436" width="420" height="436" role="img" aria-label="Deltropy">${inner(artwork)}${inner(wordmark)}</svg>\n`
const night = svg => svg.replace('#081230', '#f4f7ff').replace('#0750ff', '#589bff').replace('#060d20', '#ffffff')
await writeFile('public/logo-dark.svg', night(artwork))
await writeFile('public/deltropy.svg', lockup)
await writeFile('public/deltropy-dark.svg', night(lockup))
await writeFile('public/favicon.svg', artwork.replace('</svg>',
  '<style>@media(prefers-color-scheme:dark){g:first-of-type{fill:#f4f7ff}g:last-of-type{fill:#589bff}}</style></svg>'))
const render = size => sharp(Buffer.from(artwork), { density: 576 }).resize(size, size)
const png = await render(32).png().toBuffer()
await writeFile('public/favicon-32.png', png)
const directory = Buffer.from([0,0,1,0,1,0,32,32,0,0,1,0,32,0,0,0,0,0,22,0,0,0])
directory.writeUInt32LE(png.length, 14)
await writeFile('public/favicon.ico', Buffer.concat([directory, png]))
await render(144).flatten({ background: 'white' }).extend({
  top: 18, bottom: 18, left: 18, right: 18, background: 'white',
}).png().toFile('public/apple-touch-icon.png')
await sharp(Buffer.from(lockup), { density: 288 }).resize(360)
  .flatten({ background: 'white' }).png().toFile('docs/brand/deltropy.png')
