import { brand as siteBrand } from '../config/brand'

export interface EmailBrand {
  name: string
  url: string
  host: string
  logo: string
  accent: string
  darkAccent: string
  font: string
}

export interface EmailAction {
  label: string
  url: string
}

export interface EmailOptions {
  locale: 'zh' | 'en'
  preheader: string
  eyebrow: string
  title: string
  paragraphs: string[]
  action?: EmailAction
  linkHint?: string
  footnote?: string
  reason: string
  unsubscribe?: EmailAction
}

export interface RenderedEmail {
  subject: string
  html: string
  text: string
}

interface BrandSettings {
  organization?: string | null
  title?: string | null
  logo?: string | null
  icon?: string | null
  lightAccent?: string | null
  darkAccent?: string | null
}

const HEX = /^#[0-9a-f]{6}$/i
const text = (value: string | null | undefined) => (typeof value === 'string' ? value.trim() : '')

function absoluteAsset(value: string | null | undefined, baseUrl: string, fallback: string) {
  const root = baseUrl.endsWith('/') ? baseUrl : baseUrl + '/'
  try {
    const resolved = new URL(text(value) || fallback, root)
    if (resolved.protocol === 'http:' || resolved.protocol === 'https:') return resolved.href
  } catch {}
  try {
    return new URL(fallback, root).href
  } catch {
    return fallback
  }
}

export function emailBrand(settings: BrandSettings | null | undefined, baseUrl: string): EmailBrand {
  const name = text(settings?.organization) || text(settings?.title) || siteBrand.name
  const url = baseUrl.replace(/\/+$/, '')
  let host = url.replace(/^https?:\/\//i, '')
  try {
    host = new URL(url).host
  } catch {}
  return {
    name,
    url,
    host,
    logo: absoluteAsset(settings?.logo || settings?.icon, url, siteBrand.logo),
    accent: HEX.test(settings?.lightAccent ?? '') ? settings!.lightAccent! : siteBrand.light.accent,
    darkAccent: HEX.test(settings?.darkAccent ?? '') ? settings!.darkAccent! : siteBrand.dark.accent,
    font: siteBrand.font.replace(/"/g, "'"),
  }
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function multiline(value: string) {
  return escapeHtml(value).replace(/\r?\n/g, '<br />')
}

/** Pick dark or white button text based on the accent's relative luminance. */
export function readableOn(hex: string) {
  const match = /^#([0-9a-f]{6})$/i.exec(hex)
  if (!match) return '#ffffff'
  const channels = [0, 2, 4].map(index => {
    const value = parseInt(match[1].slice(index, index + 2), 16) / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
  return luminance > 0.18 ? '#101828' : '#ffffff'
}

export function renderEmail(brand: EmailBrand, options: EmailOptions): { html: string; text: string } {
  const lang = options.locale === 'zh' ? 'zh-CN' : 'en'
  const buttonText = readableOn(brand.accent)
  const paragraphs = options.paragraphs.filter(item => item.trim())
  const action = options.action
  const unsubscribe = options.unsubscribe

  const lines = [brand.name, '', options.title, '']
  for (const paragraph of paragraphs) lines.push(paragraph, '')
  if (action) lines.push(`${action.label}: ${action.url}`, '')
  if (options.footnote) lines.push(options.footnote, '')
  lines.push('—', options.reason)
  if (unsubscribe) lines.push(`${unsubscribe.label}: ${unsubscribe.url}`)
  lines.push(`${brand.name} · ${brand.url}`)
  const plain = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()

  const paragraphHtml = paragraphs
    .map(
      paragraph =>
        `<p class="email-text" style="margin:0 0 15px;font-family:${brand.font};font-size:15px;line-height:1.8;color:#475467;">${multiline(paragraph)}</p>`,
    )
    .join('')

  const actionHtml = action
    ? `<table role="presentation" class="email-button" cellpadding="0" cellspacing="0" border="0" style="margin:10px 0 18px;border-collapse:separate;">
            <tr>
              <td align="center" bgcolor="${brand.accent}" class="email-button-cell" style="border-radius:9px;background-color:${brand.accent};">
                <a href="${escapeHtml(action.url)}" target="_blank" rel="noopener" style="display:inline-block;padding:13px 26px;font-family:${brand.font};font-size:15px;font-weight:600;line-height:1.25;color:${buttonText};text-decoration:none;border-radius:9px;">${escapeHtml(action.label)}</a>
              </td>
            </tr>
          </table>`
    : ''

  const fallbackHtml = action
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;">
            <tr>
              <td class="email-panel" style="padding:12px 14px;background-color:#f7f9fc;border:1px solid #e8edf5;border-radius:8px;font-family:${brand.font};font-size:12px;line-height:1.7;color:#667085;word-break:break-all;">
                ${options.linkHint ? `<p style="margin:0 0 4px;">${escapeHtml(options.linkHint)}</p>` : ''}
                <a href="${escapeHtml(action.url)}" target="_blank" rel="noopener" style="color:${brand.accent};text-decoration:underline;">${escapeHtml(action.url)}</a>
              </td>
            </tr>
          </table>`
    : ''

  const footnoteHtml = options.footnote
    ? `<p class="email-muted" style="margin:22px 0 0;padding-top:18px;border-top:1px solid #edf0f5;font-family:${brand.font};font-size:13px;line-height:1.7;color:#667085;">${multiline(options.footnote)}</p>`
    : ''

  const unsubscribeHtml = unsubscribe
    ? `<table role="presentation" class="email-unsubscribe" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0 0;border-collapse:separate;">
            <tr>
              <td align="left">
                <a href="${escapeHtml(unsubscribe.url)}" target="_blank" rel="noopener" class="email-unsubscribe-link" style="display:inline-block;padding:10px 20px;font-family:${brand.font};font-size:13px;font-weight:600;line-height:1.25;color:#475467;text-decoration:none;border:1px solid #d0d5dd;border-radius:8px;background-color:#ffffff;">${escapeHtml(unsubscribe.label)}</a>
              </td>
            </tr>
          </table>`
    : ''

  const html = `<!DOCTYPE html>
<html lang="${lang}" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta name="color-scheme" content="light dark" />
  <meta name="supported-color-schemes" content="light dark" />
  <title>${escapeHtml(options.title)}</title>
  <style>
    @media (prefers-color-scheme: dark) {
      .email-body { background-color:#0b0f17 !important; }
      .email-card { background-color:#111827 !important; border-color:#1f2a3a !important; }
      .email-bar, .email-dot { background-color:${brand.darkAccent} !important; }
      .email-heading { color:#f8fafc !important; }
      .email-text { color:#cbd5e1 !important; }
      .email-muted { color:#94a3b8 !important; border-color:#1f2a3a !important; }
      .email-brand { color:#f8fafc !important; }
      .email-host, .email-host a { color:#64748b !important; }
      .email-logo-wrap { background-color:#ffffff !important; border-color:#1f2a3a !important; }
      .email-eyebrow { color:${brand.darkAccent} !important; }
      .email-panel { background-color:#0f172a !important; border-color:#1e293b !important; color:#94a3b8 !important; }
      .email-panel a { color:${brand.darkAccent} !important; }
      .email-unsubscribe-link { background-color:#0f172a !important; border-color:#334155 !important; color:#cbd5e1 !important; }
      .email-footer, .email-footer a { color:#64748b !important; }
    }
    @media only screen and (max-width: 620px) {
      .email-wrap { padding:18px 10px !important; }
      .email-card { border-radius:12px !important; }
      .email-px { padding-left:22px !important; padding-right:22px !important; }
      .email-title { font-size:22px !important; }
      .email-button, .email-button-cell { width:100% !important; }
      .email-button a { display:block !important; padding-left:14px !important; padding-right:14px !important; text-align:center !important; }
    }
  </style>
</head>
<body class="email-body" style="margin:0;padding:0;background-color:#eef1f6;-webkit-text-size-adjust:100%;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${escapeHtml(options.preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="email-body" style="background-color:#eef1f6;">
    <tr>
      <td class="email-wrap" align="center" style="padding:36px 14px;">
        <table role="presentation" class="email-card" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border:1px solid #e4e8f0;border-radius:16px;border-collapse:separate;overflow:hidden;">
          <tr>
            <td class="email-bar" style="height:4px;background-color:${brand.accent};font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td class="email-px" style="padding:26px 34px 0 34px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                      <tr>
                        <td style="vertical-align:middle;padding-right:10px;">
                          <span class="email-logo-wrap" style="display:inline-block;padding:5px 7px;background-color:#ffffff;border:1px solid #e4e8f0;border-radius:8px;line-height:0;">
                            <img src="${escapeHtml(brand.logo)}" alt="${escapeHtml(brand.name)}" height="24" class="email-logo" style="display:block;height:24px;width:auto;max-width:150px;border:0;outline:none;text-decoration:none;" />
                          </span>
                        </td>
                        <td class="email-brand" style="vertical-align:middle;font-family:${brand.font};font-size:15px;font-weight:700;color:#101828;letter-spacing:.01em;">${escapeHtml(brand.name)}</td>
                      </tr>
                    </table>
                  </td>
                  <td class="email-host" align="right" style="vertical-align:middle;font-family:${brand.font};font-size:12px;color:#98a2b3;">
                    <a href="${escapeHtml(brand.url)}" class="email-host-link" target="_blank" rel="noopener" style="color:#98a2b3;text-decoration:none;">${escapeHtml(brand.host)}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="email-px" style="padding:26px 34px 36px 34px;">
              <p class="email-eyebrow" style="margin:0 0 10px;font-family:${brand.font};font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${brand.accent};">${escapeHtml(options.eyebrow)}</p>
              <h1 class="email-heading email-title" style="margin:0 0 18px;font-family:${brand.font};font-size:25px;line-height:1.35;font-weight:700;color:#101828;letter-spacing:-.01em;">${escapeHtml(options.title)}</h1>
              ${paragraphHtml}
              ${actionHtml}
              ${fallbackHtml}
              ${footnoteHtml}
              ${unsubscribeHtml}
            </td>
          </tr>
        </table>
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
          <tr>
            <td class="email-footer" style="padding:18px 12px 0;text-align:center;font-family:${brand.font};font-size:12px;line-height:1.75;color:#8a94a6;">
              <p style="margin:0 0 6px;">${escapeHtml(options.reason)}</p>
              <p style="margin:0;">
                <a href="${escapeHtml(brand.url)}" class="email-footer-link" target="_blank" rel="noopener" style="color:#5b6475;text-decoration:underline;">${escapeHtml(brand.name)}</a> · <a href="${escapeHtml(brand.url)}" target="_blank" rel="noopener" style="color:#5b6475;text-decoration:underline;">${escapeHtml(brand.url)}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  return { html, text: plain }
}

export function welcomeSubscriptionEmail(
  brand: EmailBrand,
  input: {
    locale: 'zh' | 'en'
    url: string
    unsubscribeLabel: string
    unsubscribeUrl: string
  },
): RenderedEmail {
  const zh = input.locale === 'zh'
  return {
    subject: zh ? `订阅成功 · ${brand.name}` : `You're subscribed to ${brand.name}`,
    ...renderEmail(brand, {
      locale: input.locale,
      preheader: zh ? `你已成功订阅 ${brand.name} 的邮件更新。` : `You are now subscribed to updates from ${brand.name}.`,
      eyebrow: zh ? '邮件订阅' : 'Email subscription',
      title: zh ? '你已成功订阅' : 'You are subscribed',
      paragraphs: zh
        ? [
            `你已成功订阅「${brand.name}」的邮件更新，无需额外确认。`,
            '之后有新文章或重要更新时，我们会发送到你的邮箱。你可以随时点击邮件中的“退订”按钮取消订阅。',
          ]
        : [
            `You are now subscribed to updates from ${brand.name}. No further confirmation is needed.`,
            'We will email you when new articles or important updates are published. You can unsubscribe at any time with the button in our emails.',
          ],
      action: { label: zh ? '访问网站' : 'Visit website', url: input.url },
      linkHint: zh ? '也可以复制以下链接到浏览器打开：' : 'Or open this link in your browser:',
      footnote: zh ? '你的订阅已立即生效。' : 'Your subscription is active immediately.',
      reason: zh
        ? `你收到这封邮件，是因为你订阅了 ${brand.name} 的邮件更新。`
        : `You received this email because you subscribed to updates from ${brand.name}.`,
      unsubscribe: { label: input.unsubscribeLabel, url: input.unsubscribeUrl },
    }),
  }
}

export function newsletterEmail(
  brand: EmailBrand,
  input: {
    locale: 'zh' | 'en'
    title: string
    excerpt?: string | null
    url: string
    unsubscribeLabel: string
    unsubscribeUrl: string
  },
): RenderedEmail {
  const zh = input.locale === 'zh'
  const excerpt = text(input.excerpt)
  return {
    subject: input.title,
    ...renderEmail(brand, {
      locale: input.locale,
      preheader: excerpt || (zh ? `来自 ${brand.name} 的最新文章` : `New from ${brand.name}`),
      eyebrow: zh ? '最新发布' : 'New release',
      title: input.title,
      paragraphs: [excerpt || (zh ? `一篇新的文章已发布在 ${brand.name}。` : `A new article has been published on ${brand.name}.`)],
      action: { label: zh ? '阅读全文' : 'Read article', url: input.url },
      linkHint: zh ? '也可以复制以下链接到浏览器打开：' : 'Or open this link in your browser:',
      reason: zh
        ? `你收到这封邮件，是因为你在 ${brand.name} 订阅了文章更新。`
        : `You are receiving this email because you subscribed to updates from ${brand.name}.`,
      unsubscribe: { label: input.unsubscribeLabel, url: input.unsubscribeUrl },
    }),
  }
}

export function smtpTestEmail(brand: EmailBrand): RenderedEmail {
  return {
    subject: `${brand.name} SMTP 测试`,
    ...renderEmail(brand, {
      locale: 'zh',
      preheader: '这是一封测试邮件，用于验证 SMTP 配置。',
      eyebrow: 'SMTP TEST',
      title: '邮件通道已就绪',
      paragraphs: [
        `这是一封来自 ${brand.name} 的测试邮件。能收到它，说明当前 SMTP 配置可以正常发送邮件。`,
        'This is a test message. If you can read it, your SMTP settings are delivering mail correctly.',
      ],
      action: { label: '访问网站', url: brand.url },
      linkHint: '站点地址：',
      reason: `这是一封由 ${brand.name} 后台手动发起的测试邮件。`,
    }),
  }
}
