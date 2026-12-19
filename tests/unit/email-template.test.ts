import { expect, test } from 'vitest'
import {
  emailBrand,
  escapeHtml,
  newsletterEmail,
  readableOn,
  smtpTestEmail,
  welcomeSubscriptionEmail,
} from '../../src/lib/email-template'

const brand = emailBrand(
  { organization: 'Deltropy', logo: '/logo.svg', lightAccent: '#234bd8', darkAccent: '#91aeff' },
  'https://deltarag.org/',
)

test('brand settings supply name, logo, accents and host with safe fallbacks', () => {
  expect(brand).toMatchObject({
    name: 'Deltropy',
    url: 'https://deltarag.org',
    host: 'deltarag.org',
    logo: 'https://deltarag.org/logo.svg',
    accent: '#234bd8',
    darkAccent: '#91aeff',
  })
  const fallback = emailBrand({ lightAccent: 'not-a-color' }, 'http://127.0.0.1:3000')
  expect(fallback.accent).toMatch(/^#[0-9a-f]{6}$/i)
  expect(fallback.name).not.toBe('')
  expect(fallback.host).toBe('127.0.0.1:3000')
  expect(fallback.logo).toMatch(/^http:\/\/127\.0\.0\.1:3000\//)
  const absolute = emailBrand({ logo: 'https://cdn.example.com/brand.png' }, 'https://deltarag.org')
  expect(absolute.logo).toBe('https://cdn.example.com/brand.png')
})

test('button text contrasts with custom accent colors', () => {
  expect(readableOn('#234bd8')).toBe('#ffffff')
  expect(readableOn('#f5d90a')).toBe('#101828')
  expect(readableOn('invalid')).toBe('#ffffff')
})

test('welcome email includes branding, public URL, action button and unsubscribe button', () => {
  const mail = welcomeSubscriptionEmail(brand, {
    locale: 'zh',
    url: 'https://deltarag.org/',
    unsubscribeLabel: '退订',
    unsubscribeUrl: 'https://deltarag.org/api/subscribe?id=1&remove=abc',
  })
  expect(mail.subject).toBe('订阅成功 · Deltropy')
  expect(mail.html).toContain('<!DOCTYPE html>')
  expect(mail.html).toContain('Deltropy')
  expect(mail.html).toContain('https://deltarag.org/logo.svg')
  expect(mail.html).toContain('https://deltarag.org')
  expect(mail.html).toContain('#234bd8')
  expect(mail.html).toContain('你已成功订阅')
  expect(mail.html).toContain('无需额外确认')
  expect(mail.html).toContain('email-unsubscribe-link')
  expect(mail.html).toContain('https://deltarag.org/api/subscribe?id=1&amp;remove=abc')
  expect(mail.html).toContain('prefers-color-scheme: dark')
  expect(mail.html).not.toContain('remove=abc&')
  expect(mail.text).toContain('你已成功订阅')
  expect(mail.text).toContain('退订: https://deltarag.org/api/subscribe?id=1&remove=abc')
  expect(mail.text).toContain('Deltropy · https://deltarag.org')
  expect(mail.text).not.toContain('<')
})

test('newsletter email escapes content and includes unsubscribe button', () => {
  const mail = newsletterEmail(brand, {
    locale: 'zh',
    title: '<script>alert(1)</script>',
    excerpt: 'A <b>bold</b> summary & more',
    url: 'https://deltarag.org/news/hello',
    unsubscribeLabel: '退订',
    unsubscribeUrl: 'https://deltarag.org/api/subscribe?id=1&remove=abc',
  })
  expect(mail.subject).toBe('<script>alert(1)</script>')
  expect(mail.html).not.toContain('<script>alert(1)</script>')
  expect(mail.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;')
  expect(mail.html).toContain('A &lt;b&gt;bold&lt;/b&gt; summary &amp; more')
  expect(mail.html).toContain('https://deltarag.org/api/subscribe?id=1&amp;remove=abc')
  expect(mail.html).toContain('email-unsubscribe-link')
  expect(mail.html).toContain('阅读全文')
  expect(mail.html).toContain('https://deltarag.org/logo.svg')
  expect(mail.text).toContain('https://deltarag.org/api/subscribe?id=1&remove=abc')
})

test('English newsletter and SMTP test templates render localized copy', () => {
  const news = newsletterEmail(brand, {
    locale: 'en',
    title: 'Release notes',
    excerpt: '',
    url: 'https://deltarag.org/news/release',
    unsubscribeLabel: 'Unsubscribe',
    unsubscribeUrl: 'https://deltarag.org/api/subscribe?id=2&remove=def',
  })
  expect(news.html).toContain('Read article')
  expect(news.html).toContain('Unsubscribe')
  expect(news.html).toContain('email-unsubscribe-link')
  expect(news.text).toContain('Read article: https://deltarag.org/news/release')

  const test = smtpTestEmail(brand)
  expect(test.subject).toContain('SMTP')
  expect(test.html).toContain('邮件通道已就绪')
  expect(test.html).toContain('https://deltarag.org')
  expect(test.html).toContain('https://deltarag.org/logo.svg')
  expect(test.text).toContain('https://deltarag.org')
  expect(escapeHtml(`"'&<>`)).toBe('&quot;&#39;&amp;&lt;&gt;')
})
