'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useSite } from '@/components/theme-provider'

const COPY = {
  zh: {
    title: '注册成为成员',
    intro: '注册后系统会创建一个绑定当前账号的成员资料，管理员可以在后台查看和编辑。',
    approvalNote: '注册申请需要管理员审批，通过后才能登录。',
    name: '姓名或署名',
    email: '邮箱',
    password: '密码（至少 8 位）',
    inviteCode: '邀请码',
    invitePlaceholder: '请输入注册邀请码',
    submit: '注册成员',
    sending: '提交中...',
    done: '注册成功，已绑定成员账号。管理员可在后台查看或编辑你的资料。',
    donePending: '注册申请已提交，请等待管理员审批。通过后即可登录。',
    errors: {
      registration_closed: '当前未开放新成员注册。',
      invalid_name: '请输入 2 到 60 个字符的姓名或署名。',
      invalid_email: '请输入有效的邮箱地址。',
      weak_password: '密码长度需为 8 到 128 位。',
      invalid_invite: '邀请码无效。',
      email_taken: '该邮箱已注册。',
      registration_failed: '注册失败，请稍后重试。',
    } as Record<string, string>,
  },
  en: {
    title: 'Register as a member',
    intro: 'Registration creates a backend account and a linked member profile that administrators can edit in the console.',
    approvalNote: 'Registration requests require administrator approval before you can sign in.',
    name: 'Name or byline',
    email: 'Email',
    password: 'Password (at least 8 characters)',
    inviteCode: 'Invite code',
    invitePlaceholder: 'Enter your invite code',
    submit: 'Register',
    sending: 'Submitting...',
    done: 'Registration succeeded. Your account and member profile are linked.',
    donePending: 'Your registration request was submitted. You can sign in after an administrator approves it.',
    errors: {
      registration_closed: 'New member registration is currently closed.',
      invalid_name: 'Enter a name between 2 and 60 characters.',
      invalid_email: 'Enter a valid email address.',
      weak_password: 'Password must be 8 to 128 characters.',
      invalid_invite: 'The invite code is not valid.',
      email_taken: 'This email is already registered.',
      registration_failed: 'Registration failed. Try again later.',
    } as Record<string, string>,
  },
}

const inputClass = 'min-h-[44px] w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]'

export function MemberRegisterForm({
  requireInvite = false,
  requireApproval = false,
}: {
  requireInvite?: boolean
  requireApproval?: boolean
}) {
  const { locale } = useSite()
  const router = useRouter()
  const isZh = locale.startsWith('zh')
  const copy = isZh ? COPY.zh : COPY.en
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState('')

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/members/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, inviteCode }),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(copy.errors[body.error as string] || copy.errors.registration_failed)
        setStatus('idle')
        return
      }
      setName('')
      setEmail('')
      setPassword('')
      setInviteCode('')
      setPending(Boolean(body.pending))
      setStatus('done')
      router.refresh()
    } catch {
      setError(copy.errors.registration_failed)
      setStatus('idle')
    }
  }

  return (
    <section aria-label={copy.title} className="mt-16 rounded-2xl border border-[var(--line)] p-6 sm:p-8">
      <h2 className="text-2xl">{copy.title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--dim)]">{copy.intro}</p>
      {requireApproval && (
        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[var(--accent)]">{copy.approvalNote}</p>
      )}
      {status === 'done' ? (
        <p role="status" className="mt-4 text-sm font-medium text-[var(--accent)]">
          {pending ? copy.donePending : copy.done}
        </p>
      ) : (
        <form onSubmit={submit} className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-xs text-[var(--dim)]">
            <span>{copy.name}</span>
            <input className={inputClass} value={name} onChange={event => setName(event.target.value)}
              minLength={2} maxLength={60} required autoComplete="name" />
          </label>
          <label className="space-y-1 text-xs text-[var(--dim)]">
            <span>{copy.email}</span>
            <input className={inputClass} type="email" value={email} onChange={event => setEmail(event.target.value)}
              maxLength={254} required autoComplete="email" />
          </label>
          <label className="space-y-1 text-xs text-[var(--dim)] sm:col-span-2">
            <span>{copy.password}</span>
            <input className={inputClass} type="password" value={password} onChange={event => setPassword(event.target.value)}
              minLength={8} maxLength={128} required autoComplete="new-password" />
          </label>
          {requireInvite && (
            <label className="space-y-1 text-xs text-[var(--dim)] sm:col-span-2">
              <span>{copy.inviteCode}</span>
              <input className={inputClass} value={inviteCode} onChange={event => setInviteCode(event.target.value)}
                maxLength={200} required autoComplete="off" placeholder={copy.invitePlaceholder} />
            </label>
          )}
          <div className="sm:col-span-2">
            <button type="submit" disabled={status === 'sending'}
              className="min-h-[44px] rounded-full bg-[var(--ink)] px-5 text-sm font-medium text-[var(--surface)] transition-opacity hover:opacity-80 disabled:opacity-50">
              {status === 'sending' ? copy.sending : copy.submit}
            </button>
          </div>
        </form>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-red-500">{error}</p>}
    </section>
  )
}
