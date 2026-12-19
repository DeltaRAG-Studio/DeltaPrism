import type { VaultAsset } from './posts'

export type PreviewKind = 'pdf' | 'text' | 'image' | 'audio' | 'video' | 'unsupported'

const TEXT_EXTENSIONS = new Set([
  'txt', 'text', 'md', 'markdown', 'mdx', 'csv', 'tsv', 'json', 'jsonl', 'ndjson',
  'yaml', 'yml', 'xml', 'toml', 'ini', 'cfg', 'conf', 'log', 'rst', 'tex', 'bib',
  'srt', 'vtt', 'nfo', 'diff', 'patch', 'sql', 'graphql', 'gql', 'css', 'scss',
  'less', 'map', 'env', 'properties', 'gitignore', 'editorconfig',
])
const TEXT_MIME = /^(?:text\/(?:plain|markdown|csv|tab-separated-values|xml|yaml|css|richtext|x-web-markdown)|application\/(?:json|ld\+json|xml|x-yaml|yaml|toml|x-ndjson|sql|graphql|x-httpd-php|rtf))$/i
const IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'avif', 'bmp', 'ico', 'tif', 'tiff', 'heic', 'svg'])
const AUDIO_EXTENSIONS = new Set(['mp3', 'wav', 'ogg', 'oga', 'm4a', 'flac', 'aac', 'opus'])
const VIDEO_EXTENSIONS = new Set(['mp4', 'mov', 'webm', 'ogv', 'm4v', 'mkv'])

export function fileExtension(name?: string | null) {
  const clean = (name || '').split(/[?#]/, 1)[0]
  const base = clean.split('/').pop() || ''
  const dot = base.lastIndexOf('.')
  return dot > 0 ? base.slice(dot + 1).toLowerCase() : ''
}

export function fileNameFromUrl(url?: string | null) {
  if (!url) return ''
  let path = url.trim()
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(path)) {
    try { path = new URL(path).pathname } catch { /* keep original */ }
  }
  path = path.split(/[?#]/, 1)[0]
  try { path = decodeURIComponent(path) } catch { /* keep original */ }
  return path.split('/').pop() || ''
}

export function previewKind(mime?: string | null, filename?: string | null): PreviewKind {
  const type = (mime || '').split(';')[0].trim().toLowerCase()
  const ext = fileExtension(filename)
  if (type === 'application/pdf' || ext === 'pdf') return 'pdf'
  if (type.startsWith('image/') || IMAGE_EXTENSIONS.has(ext)) return 'image'
  if (type.startsWith('audio/') || AUDIO_EXTENSIONS.has(ext)) return 'audio'
  if (type.startsWith('video/') || VIDEO_EXTENSIONS.has(ext)) return 'video'
  if (TEXT_MIME.test(type) || TEXT_EXTENSIONS.has(ext)) return 'text'
  return 'unsupported'
}

export function isNonMediaFile(mime?: string | null, filename?: string | null) {
  const kind = previewKind(mime, filename)
  return kind !== 'image' && kind !== 'audio' && kind !== 'video'
}

export function formatFileSize(bytes?: number | null) {
  if (bytes == null || !Number.isFinite(bytes) || bytes < 0) return ''
  if (bytes < 1024) return bytes + ' B'
  const units = ['KB', 'MB', 'GB', 'TB']
  let value = bytes / 1024
  let index = 0
  while (value >= 1024 && index < units.length - 1) {
    value /= 1024
    index++
  }
  return (value >= 10 ? value.toFixed(0) : value.toFixed(1)) + ' ' + units[index]
}

export function fileTypeLabel(mime?: string | null, filename?: string | null) {
  const ext = fileExtension(filename)
  if (ext) return ext.toUpperCase()
  const type = (mime || '').split(';')[0].trim().toLowerCase()
  if (!type) return 'FILE'
  if (type === 'application/pdf') return 'PDF'
  if (type === 'text/plain') return 'TXT'
  if (type === 'application/json') return 'JSON'
  const subtype = type.split('/')[1] || type
  return subtype.replace(/^x-/, '').slice(0, 8).toUpperCase() || 'FILE'
}

export function assetKey(url: string) {
  let value = url.trim()
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(value)) {
    try { value = new URL(value).pathname } catch { /* keep original */ }
  }
  try { value = decodeURIComponent(value) } catch { /* keep original */ }
  return value.replace(/^\/+/, '')
}

export function findAsset(href: string | undefined | null, assets?: VaultAsset[]): VaultAsset | undefined {
  if (!href) return undefined
  const key = assetKey(href)
  const found = assets?.find(asset => assetKey(asset.url) === key)
  if (found) return found
  const prefix = 'api/media/file/'
  if (!key.startsWith(prefix)) return undefined
  const filename = key.slice(prefix.length)
  if (!filename || filename.includes('/')) return undefined
  return isNonMediaFile(undefined, filename) ? { url: href, filename } : undefined
}
