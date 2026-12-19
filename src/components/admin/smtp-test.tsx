'use client'

import { useState } from 'react'

export function SmtpTest() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')
  const send = async () => {
    setStatus('正在发送…')
    try {
      const response = await fetch('/api/mail-test', {
        method: 'POST', credentials: 'include',
        headers: { 'content-type': 'application/json', 'x-mail-test': '1' },
        body: JSON.stringify({ email }),
      })
      const body = await response.json().catch(() => ({}))
      setStatus(response.ok ? '测试邮件已发送' : (body.error || '发送失败'))
    } catch {
      setStatus('发送失败')
    }
  }
  return (
    <div className="field-type">
      <label className="field-label" htmlFor="smtp-test-email">发送测试邮件</label>
      <div style={{ display: 'flex', gap: 8 }}>
        <input id="smtp-test-email" type="email" value={email} onChange={event => setEmail(event.target.value)}
          placeholder="you@example.com"
          style={{ flex: 1, padding: 12, border: '1px solid var(--theme-elevation-150)', borderRadius: 4, background: 'var(--theme-input-bg)' }} />
        <button type="button" onClick={send} className="btn btn--style-primary btn--size-medium">发送</button>
      </div>
      {status && <p className="field-description">{status}</p>}
    </div>
  )
}
