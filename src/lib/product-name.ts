// Display archived prose under today's name without modifying paths, snippets or links.
export function studioName(text: string) {
  return text.replace(
    /<code\b[^>]*>[\s\S]*?<\/code>|<[^>]+>|`[^`]*`|https?:\/\/[^\s<>]+|(?<![\w/-])(?:DeltaRAG(?: Studio)?|Studio)(?![\w/-])/g,
    token => token === 'DeltaRAG' || token === 'Studio' ? 'DeltaRAG Studio' : token,
  )
}
