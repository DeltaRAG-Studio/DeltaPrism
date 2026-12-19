import type { GlobalConfig, Access } from 'payload'
import { seal } from '../lib/vault/git'

const manage: Access = ({ req }) => req.user?.role === 'admin' || req.user?.id === 1

export const MailSettings: GlobalConfig = {
  slug: 'mail-settings',
  label: '邮件推送 · SMTP',
  admin: { group: '网站管理', description: '保存并启用后发送订阅成功通知与文章推送邮件。请在「网站管理 → 站点设置 → 品牌与搜索」填写站点公网 URL。' },
  access: { read: manage, update: manage },
  fields: [
    { type: 'checkbox', name: 'enabled', label: '启用邮件订阅' },
    { type: 'text', name: 'host', label: 'SMTP 主机' },
    { type: 'number', name: 'port', min: 1, max: 65535, defaultValue: 587 },
    { type: 'checkbox', name: 'secure', label: '连接时使用 TLS（465），关闭时使用 STARTTLS（587）' },
    { type: 'text', name: 'username', label: '登录名' },
    { type: 'text', name: 'password', label: '授权码（留空保留已保存的值）',
      virtual: true, admin: { readOnly: false, components: { Field: '/components/admin/smtp-password#SmtpPassword' } },
      hooks: { afterRead: [() => ''] } },
    { type: 'text', name: 'credential', hidden: true, access: { read: () => false } },
    { type: 'email', name: 'sender', label: '发件地址' },
    { type: 'text', name: 'senderName', label: '发件人名称', admin: { description: '可选。显示在收件人邮箱中的发件人名称，留空时仅显示发件地址。' } },
    { type: 'checkbox', name: 'notify', label: '发布文章时向已确认的订阅者发信', defaultValue: true },
    { type: 'ui', name: 'test', admin: { components: { Field: '/components/admin/smtp-test#SmtpTest' } } },
  ],
  hooks: { beforeChange: [({ data, originalDoc }) => {
    const next = { ...originalDoc, ...data }
    const binding = [next.host,next.port,next.username,next.secure].join('|')
    const old = [originalDoc?.host,originalDoc?.port,originalDoc?.username,originalDoc?.secure].join('|')
    if (typeof data.senderName === 'string') data.senderName = data.senderName.trim()
    delete data.credential
    if (data.password) data.credential = seal(data.password,0,'smtp:'+binding)
    else if (old !== binding) data.credential = null
    delete data.password
    return data
  }] },
}
