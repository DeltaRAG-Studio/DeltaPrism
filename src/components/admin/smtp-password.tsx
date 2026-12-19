'use client'

import { useField } from '@payloadcms/ui'

export function SmtpPassword({ path, readOnly }: { path: string; readOnly?: boolean }) {
  const { value, setValue } = useField<string>({ path })
  return (
    <div className="field-type text">
      <label className="field-label" htmlFor="smtp-credential-input">授权码（留空保留已保存的值）</label>
      <input id="smtp-credential-input" type="password" autoComplete="new-password"
        value={value || ''} onChange={event => setValue(event.target.value)} readOnly={readOnly}
        style={{ width:'100%', padding:'12px', border:'1px solid var(--theme-elevation-150)', borderRadius:'4px', background:'var(--theme-input-bg)' }} />
    </div>
  )
}
