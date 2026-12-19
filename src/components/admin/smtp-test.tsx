'use client'

import { useState } from 'react'

export function SmtpTest() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const send = async () => {
    if (busy) return
    const address = email.trim()
    if (address.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(address)) {
      setStatus('请输入有效邮箱')
      return
    }
    setBusy(true)
    setStatus('正在发送…')
    try {
      const response = await fetch('/api/mail-test', {
        method: 'POST', credentials: 'include',
        headers: { 'content-type': 'application/json', 'x-mail-test': '1' },
        body: JSON.stringify({ email: address }),
      })
      const body = await response.json().catch(() => ({}))
      setStatus(response.ok && body.ok ? '测试邮件已发送' : (body.error || '发送失败'))
    } catch {
      setStatus('发送失败，请检查网络连接')
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="field-type">
      <label className="field-label" htmlFor="smtp-test-email">发送测试邮件</label>
      <div style={{ display: 'flex', gap: 8 }}>
        <input id="smtp-test-email" type="text" inputMode="email" disabled={busy} value={email}
          onKeyDown={event => {
            if (event.key === 'Enter') { event.preventDefault(); void send() }
          }} onChange={event => { setEmail(event.target.value); setStatus('') }}
          placeholder="you@example.com"
          style={{ minWidth: 0, flex: 1, padding: 12, border: '1px solid var(--theme-elevation-150)', borderRadius: 4, background: 'var(--theme-input-bg)' }} />
        <button type="button" disabled={busy} onClick={send} className="btn btn--style-primary btn--size-medium">发送</button>
      </div>
      <p role="status" className="field-description">{status || '使用已保存的 SMTP 配置发送，请先保存修改。'}</p>
    </div>
  )
}
