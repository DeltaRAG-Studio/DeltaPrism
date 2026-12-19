import { studioName } from './product-name'

export interface ChangelogEntry {
  name: string
  date: string
  released: boolean
  id: string
  bodyHtml: string
}

const PICTOGRAPH_RE =
  /[0-9#*]\uFE0F?\u20E3|[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}](?:[\uFE0E\uFE0F\u200D\u{E0020}-\u{E007F}])*/gu

function escapeText(s: string) {
  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

const DEFAULT_LINK_BASE = 'https://github.com/Deltropy/DeltaRAG-Studio/blob/main/'

function inlineText(s: string, allowLinks = true, linkBase = DEFAULT_LINK_BASE): string {
  return escapeText(s).replace(
    /`([^`]+)`|\*\*(.+?)\*\*|\[([^\]]+)\]\(([^\s)]+)\)/g,
    (
      _match,
      code: string | undefined,
      bold: string | undefined,
      label: string | undefined,
      href: string | undefined,
    ) => {
      if (code) return `<code>${code}</code>`
      if (bold) return `<strong>${inlineText(bold.replaceAll('&amp;', '&'), allowLinks, linkBase)}</strong>`
      if (!label || !href || !allowLinks) return label || ''
      try {
        const url = new URL(
          href.replaceAll('&amp;', '&'),
          linkBase,
        )
        if (url.protocol !== 'https:') return label
        return `<a target="_blank" rel="noopener noreferrer" href="${escapeText(url.href)}">${inlineText(label.replaceAll('&amp;', '&'), false, linkBase)}</a>`
      } catch {
        return label
      }
    },
  )
}

function renderLinesToHtml(lines: string[], linkBase: string): string {
  let html = ''
  let depth = 0
  const end = () => {
    while (depth > 0) {
      html += '</li></ul>'
      depth--
    }
  }
  for (const line of lines) {
    if (!line.trim()) continue
    const item = line.match(/^(\s*)[-*] (.+)/)
    if (item) {
      const level = item[1] && depth ? 2 : 1
      while (depth > level) {
        html += '</li></ul>'
        depth--
      }
      html += level > depth ? '<ul><li>' : '</li><li>'
      depth = level
      html += inlineText(item[2], true, linkBase)
    } else {
      end()
      html += line.startsWith('### ') ? `<h2>${inlineText(line.slice(4), true, linkBase)}</h2>` : `<p>${inlineText(line, true, linkBase)}</p>`
    }
  }
  end()
  return html
}

export function parseChangelogMarkdown(source: string, linkBase = DEFAULT_LINK_BASE): ChangelogEntry[] {
  const clean = source.replace(PICTOGRAPH_RE, '')
  const raw: Array<{ name: string; date: string; lines: string[] }> = []
  for (const line of clean.replace(/\r/g, '').split('\n')) {
    const match = line.match(
      /^## +\[?(Unreleased|v?\d+\.\d+\.\d+(?:[-+][\w.-]+)?)\]?(?: +[-–—] +(\d{4}-\d{2}-\d{2}))?\s*$/i,
    )
    if (match) {
      raw.push({ name: match[1].replace(/^v/i, ''), date: match[2] || '', lines: [] })
    } else if (raw.length && !/^\[.+?\]: |^---\s*$/.test(line)) {
      raw[raw.length - 1].lines.push(line)
    }
  }

  return raw
    .filter((entry) => entry.lines.some((l) => l.trim()))
    .map((entry) => {
      const released = /^\d/.test(entry.name)
      return {
        name: entry.name,
        date: entry.date,
        released,
        id: released ? `v${entry.name}` : 'pending',
        bodyHtml: studioName(renderLinesToHtml(entry.lines, linkBase)),
      }
    })
}
