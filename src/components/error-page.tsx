'use client'

import Link from 'next/link'
import { ArrowLeft, Home, RotateCw } from 'lucide-react'
import { useSite } from './theme-provider'
import './error-page.css'

const MESSAGES: Record<number, { zh: string; en: string; zhBody: string; enBody: string }> = {
  404: {
    zh: '页面不存在',
    en: 'Page not found',
    zhBody: '你访问的页面可能已被移动、删除，或者链接有误。',
    enBody: 'The page may have moved, been removed, or the link is incorrect.',
  },
  500: {
    zh: '服务暂时出错',
    en: 'Something went wrong',
    zhBody: '服务器遇到了意外问题，请稍后重试。',
    enBody: 'The server ran into an unexpected problem. Please try again in a moment.',
  },
  502: {
    zh: '网关错误',
    en: 'Bad gateway',
    zhBody: '上游服务暂时没有正确响应，请稍后重试。',
    enBody: 'The upstream service did not respond correctly. Please try again later.',
  },
  503: {
    zh: '服务暂不可用',
    en: 'Service unavailable',
    zhBody: '站点正在维护或暂时繁忙，请稍后重试。',
    enBody: 'The site is under maintenance or temporarily busy. Please try again later.',
  },
  504: {
    zh: '请求超时',
    en: 'Gateway timeout',
    zhBody: '服务器响应超时，请稍后重试。',
    enBody: 'The server took too long to respond. Please try again later.',
  },
}

export function ErrorPage({ code = 500, onRetry }: { code?: number; onRetry?: () => void }) {
  const { locale } = useSite()
  const zh = locale.startsWith('zh')
  const message = MESSAGES[code] ?? MESSAGES[500]
  return (
    <main className="dp-error">
      <div className="dp-error-code" aria-hidden="true">{code}</div>
      <p className="dp-error-kicker">{zh ? '错误' : 'Error'} {code}</p>
      <h1>{zh ? message.zh : message.en}</h1>
      <p className="dp-error-copy">{zh ? message.zhBody : message.enBody}</p>
      <div className="dp-error-actions">
        <Link href="/" className="dp-error-primary">
          <Home size={16} aria-hidden="true" />
          <span>{zh ? '返回首页' : 'Back home'}</span>
        </Link>
        {onRetry ? (
          <button type="button" onClick={onRetry} className="dp-error-secondary">
            <RotateCw size={16} aria-hidden="true" />
            <span>{zh ? '重试' : 'Try again'}</span>
          </button>
        ) : (
          <button type="button" onClick={() => window.history.back()} className="dp-error-secondary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{zh ? '返回上一页' : 'Go back'}</span>
          </button>
        )}
      </div>
    </main>
  )
}
