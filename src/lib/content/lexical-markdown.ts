import { convertLexicalToMarkdown, editorConfigFactory } from '@payloadcms/richtext-lexical'
import type { Payload } from 'payload'

type EditorConfig = Awaited<ReturnType<typeof editorConfigFactory.default>>
const configs = new WeakMap<object, Promise<EditorConfig>>()

function editorConfig(payload: Payload) {
  let pending = configs.get(payload.config)
  if (!pending) {
    pending = editorConfigFactory.default({ config: payload.config })
    configs.set(payload.config, pending)
  }
  return pending
}

/** Convert a Lexical rich-text value to Markdown for vault exports. */
export async function lexicalToMarkdown(payload: Payload, value: unknown): Promise<string> {
  if (!value || typeof value !== 'object' || !('root' in value)) return ''
  try {
    const editor = await editorConfig(payload)
    return convertLexicalToMarkdown({ data: value as Parameters<typeof convertLexicalToMarkdown>[0]['data'], editorConfig: editor }).trim()
  } catch (error) {
    payload.logger.error('Could not convert rich text to Markdown: ' + (error instanceof Error ? error.message : 'unknown error'))
    return ''
  }
}
