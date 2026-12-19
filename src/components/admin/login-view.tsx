import { redirect } from 'next/navigation'
import { getSafeRedirect } from 'payload/shared'
import type { AdminViewServerProps } from 'payload'
import { brand } from '@/config/brand'
import { SITE_CONFIG } from '@/config/site'
import { AdminLoginForm } from './login-form'
import './login.css'

export function AdminLoginView({ initPageResult, searchParams }: AdminViewServerProps) {
  const { req } = initPageResult
  const { payload, user } = req
  const { config } = payload
  const redirectParam = searchParams && typeof searchParams.redirect === 'string' ? searchParams.redirect : undefined
  const redirectUrl = getSafeRedirect({ fallbackTo: config.routes.admin ?? '/admin', redirectTo: redirectParam ?? '' })
  if (user) redirect(redirectUrl)
  return (
    <div className="dp-admin-login">
      <div className="login__brand">
        <img src={brand.logo} alt="" width={42} height={42} />
        <span>{SITE_CONFIG.platform}</span>
      </div>
      <AdminLoginForm redirect={redirectUrl} />
    </div>
  )
}
