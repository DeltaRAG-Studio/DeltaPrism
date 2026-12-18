'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useSite } from '../theme-provider'

export function CodeSnippet({ command }: { command: string }) {
  const { t } = useSite()
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="relative my-5 rounded-2xl bg-[var(--panel)]">
      <pre className="m-0 overflow-x-auto py-4 pr-14 pl-5 font-mono text-[13.5px] leading-relaxed whitespace-pre-wrap break-all">
        <code>{command}</code>
      </pre>
      <button
        type="button"
        onClick={handleCopy}
        title={copied ? t.copied : t.copy}
        aria-label={copied ? t.copied : t.copy}
        className="absolute top-2.5 right-2.5 grid h-9 w-9 place-items-center rounded-lg text-[var(--dim)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
      >
        {copied ? (
          <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  )
}

