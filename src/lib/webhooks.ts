import { lookup } from 'node:dns/promises'
import { isIP } from 'node:net'
import type { Payload } from 'payload'
import { dispatchWebhook, type PushPayload, type WebhookTarget } from './push'

const PRIVATE_V4 = /^(?:0\.|10\.|127\.|169\.254\.|192\.168\.|172\.(?:1[6-9]|2\d|3[0-1])\.)/

export function validWebhookUrl(value?: string | null) {
  if (!value) return false
  try {
    const url = new URL(value)
    if (url.username || url.password || url.hash) return false
    const host = url.hostname.replace(/^\[|\]$/g, '').toLowerCase()
    const local = host === 'localhost' || host === '127.0.0.1' || host === '::1'
    if (local) return url.protocol === 'http:' || url.protocol === 'https:'
    return url.protocol === 'https:' && !isPrivateAddress(host)
  } catch {
    return false
  }
}

export function isPrivateAddress(host: string) {
  const value = host.replace(/^\[|\]$/g, '').toLowerCase()
  if (value === 'localhost' || value.endsWith('.localhost') || value === '::1') return true
  if (value.startsWith('fe80:') || value.startsWith('fc') || value.startsWith('fd')) return true
  if (PRIVATE_V4.test(value) || value === '::' || value.startsWith('::ffff:')) {
    const mapped = value.startsWith('::ffff:') ? value.slice(7) : value
    return mapped === value ? PRIVATE_V4.test(value) || value === '::' : PRIVATE_V4.test(mapped) || mapped === '127.0.0.1'
  }
  return false
}

export async function publicWebhookUrl(value: string) {
  if (!validWebhookUrl(value)) return false
  const host = new URL(value).hostname.replace(/^\[|\]$/g, '')
  if (host === 'localhost' || host === '127.0.0.1' || host === '::1') return true
  if (isIP(host)) return !isPrivateAddress(host)
  try {
    const records = await lookup(host, { all: true })
    return records.length > 0 && records.every(record => !isPrivateAddress(record.address))
  } catch {
    return false
  }
}

export async function notifyWebhooks(payload: Payload, event: PushPayload) {
  try {
    const { docs } = await payload.find({
      collection: 'webhooks', pagination: false, depth: 0,
      where: { and: [{ active: { equals: true } }, { events: { contains: event.event } }] },
    })
    await Promise.all(docs.map(async doc => {
      if (!doc.url || !await publicWebhookUrl(doc.url)) return
      const result = await dispatchWebhook({ channel: doc.channel as WebhookTarget['channel'], url: doc.url }, event)
      if (!result.ok) payload.logger.error('Webhook delivery failed for '+doc.id)
    }))
  } catch {
    payload.logger.error('Webhook delivery unavailable.')
  }
}
