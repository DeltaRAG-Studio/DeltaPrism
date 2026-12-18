export function anchor(s: string) {
  return 'note-' + s.trim().replace(/^\^/,'').normalize('NFC').toLowerCase().replace(/\s+/g,'-')
}

