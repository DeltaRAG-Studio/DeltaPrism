import { expect, test } from 'vitest'
import { isPrivateAddress, validWebhookUrl } from '../../src/lib/webhooks'
import { formatWebhookBody } from '../../src/lib/push'

test('webhook URLs require HTTPS, except for local debugging hosts', () => {
  for (const url of ['https://hooks.example.com/deltropy', 'http://localhost:3000/hook', 'https://127.0.0.1/hook']) {
    expect(validWebhookUrl(url)).toBe(true)
  }
  for (const url of ['http://hooks.example.com/deltropy', 'https://user:pass@hooks.example.com/x', 'https://192.168.1.8/hook', 'javascript:alert(1)']) {
    expect(validWebhookUrl(url)).toBe(false)
  }
})

test('private and loopback addresses are rejected for outbound webhooks', () => {
  for (const host of ['localhost', '127.0.0.1', '10.0.0.8', '192.168.0.2', '172.16.0.1', '169.254.1.1', '::1']) {
    expect(isPrivateAddress(host)).toBe(true)
  }
  expect(isPrivateAddress('1.1.1.1')).toBe(false)
})

test('webhook bodies keep the published title, summary and URL', () => {
  const payload = { event: 'announcement.published' as const, title: 'Launch', summary: 'Site is live', url: 'https://deltropy.com/', publishedAt: '2026-12-19T00:00:00.000Z' }
  expect(formatWebhookBody('slack', payload)).toEqual({ text: '*Launch*\nSite is live\nhttps://deltropy.com/' })
  expect(formatWebhookBody('custom', payload)).toEqual(payload)
})
