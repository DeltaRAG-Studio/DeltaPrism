export interface PushPayload {
  event: 'post.published' | 'announcement.published'
  title: string
  summary: string
  url: string
  publishedAt: string
}

export interface WebhookTarget {
  channel: 'slack' | 'discord' | 'feishu' | 'telegram' | 'custom'
  url: string
}

export function formatWebhookBody(channel: WebhookTarget['channel'], payload: PushPayload) {
  switch (channel) {
    case 'slack':
      return { text: `*${payload.title}*\n${payload.summary}\n${payload.url}` }
    case 'discord':
      return { content: `**${payload.title}**\n${payload.summary}\n${payload.url}` }
    case 'feishu':
      return {
        msg_type: 'text',
        content: { text: `${payload.title}\n${payload.summary}\n${payload.url}` },
      }
    case 'telegram':
      return { text: `${payload.title}\n${payload.summary}\n${payload.url}` }
    default:
      return payload
  }
}

export async function dispatchWebhook(target: WebhookTarget, payload: PushPayload) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const res = await fetch(target.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formatWebhookBody(target.channel, payload)),
      signal: controller.signal,
    })
    return { ok: res.ok, status: res.status }
  } catch {
    return { ok: false, status: 0 }
  } finally {
    clearTimeout(timer)
  }
}
