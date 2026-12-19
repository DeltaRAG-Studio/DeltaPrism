import { missingSettings } from '../config/deltropy-settings'
import { demo, siteUrl, validPublicUrl } from '../lib/preset'
import { DELTROPY_SEARCH_DESCRIPTION } from '../lib/site-metadata'
import { isStaffUser, staff } from '../lib/access'
import type { Field, GlobalConfig } from 'payload'
import { ENABLED_NAV_GROUPS, SITE_CONFIG } from '../config/site'

const text = (name: string, label: string, defaultValue?: string): Field =>
  ({ name, label, type: 'text', defaultValue, maxLength: 300 })
const pair = (name: string, label: string): Field => ({
  type: 'row', fields: [text(name, label + ' · EN'), text(name + 'Zh', label + ' · 中文')],
})
const toggle = (name: string, label: string): Field => ({ name, label, type: 'checkbox', defaultValue: true })
const link = (name: string, label: string, defaultValue?: string): Field => ({
  name, label, type: 'text', defaultValue,
  validate: (value: string | null | undefined) => !value || (name === 'cliUrl' && /^#[\w-]+$/.test(value)) || /^(https:\/\/[^/]|\/(?!\/))[^\s\\]*$/.test(value) || '请输入站内路径或 HTTPS 地址',
})
const productFields = (name: string, label: string): Field => ({
  type: 'collapsible', label, admin: { initCollapsed: true }, fields: [
    pair(name + 'Card', '首页卡片标题'), pair(name + 'Intro', '产品页简介'),
    pair(name + 'Action', '主按钮文字'), link(name + 'Url', '主按钮地址'),
  ],
})
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings', label: '站点设置 · Site settings',
  admin: { group: '网站管理', description: '保存后刷新网站查看。可选文案留空沿用内置内容。请勿填写密钥。' },
  hooks: { afterRead: [({ doc, context }) => {
    if (demo && !context.rawSettings) Object.assign(doc, missingSettings(doc))
    for (const link of doc.links ?? []) {
      if (link.href === '/experiments' && /^(实验|研究)中心\s*[（(]00[–—-]10[）)]$/.test(link.zh)) link.zh = '研究中心'
    }
    return doc
  }] },
  access: { read: () => true, update: staff },
  fields: [{ type: 'tabs', tabs: [
    { label: '品牌与搜索', fields: [
      text('organization', '组织名称', demo ? SITE_CONFIG.organization : 'My Site'),
      { type: 'text', name: 'publicUrl', label: '站点公网 URL',
        admin: { placeholder: siteUrl(), description: '例如 https://example.com。用于邮件确认、退订链接及 RSS、Atom、JSON Feed。留空时使用部署环境的 SITE_URL / NEXT_PUBLIC_SERVER_URL。' },
        access: { update: ({req}) => req.user?.role === 'admin' || req.user?.id === 1 },
        validate: (value: string | null | undefined) => !value?.trim() || validPublicUrl(value.trim()) || '请输入完整的 HTTP 或 HTTPS 站点根地址' },
      text('title', '网站标题 · EN'), text('titleZh', '网站标题 · 简体中文'),
      text('titleZhTw', '网站标题 · 繁體中文'), text('titleJa', '网站标题 · 日本語'),
      text('titleDe', '网站标题 · Deutsch'), text('titleFr', '网站标题 · Français'),
      text('titleEs', '网站标题 · Español'), text('description', 'SEO 搜索摘要', demo ? DELTROPY_SEARCH_DESCRIPTION : undefined),
      link('logo', '浅色标志'), link('darkLogo', '深色标志'), link('icon', '亮色标签页图标'), link('darkIcon', '深色标签页图标'),
      ...['light','dark'].map((mode): Field => ({
        name: mode + 'Accent', label: mode === 'light' ? '浅色强调色' : '深色强调色', type: 'text',
        validate: (v: string | null | undefined) => !v || /^#[0-9a-f]{6}$/i.test(v) || '使用 #RRGGBB 格式',
      })),
    ] },
    { label: '首页', fields: [
      pair('headline', '首屏标题'), pair('tagline', '副标题'), pair('mission', '品牌理念'),
      link('heroImage', '背景图 · 可填写媒体库路径'), toggle('wildlife', '动态海洋生物'), toggle('lightEffects','水下光效'),
      pair('briefing', '资讯标题'), pair('scrollLabel', '下滑按钮'),
      { name: 'postCount', label: '首页文章数', type: 'number', min: 1, max: 12, defaultValue: 4 },
      toggle('showNews','展示资讯'), toggle('showProducts','展示产品'),
      toggle('showResearch','展示研究'), toggle('showSubscribe','展示订阅'),
    ] },
    { label: '导航', fields: [
      { name: 'hideAdminEntry', type: 'checkbox', label: '隐藏内容管理后台入口', defaultValue: false,
        admin: { description: '开启后隐藏公开页面的后台入口，仍可直接访问 /admin 登录。' } },
      ...ENABLED_NAV_GROUPS.map(g => toggle('nav_' + g.id, '显示' + g.label['zh-CN'])),
      { type: 'checkbox', name: 'newsroom', label: '新闻独立为一级菜单', defaultValue: true },
      { type: 'array', name: 'links', label: '菜单条目', admin: { initCollapsed: true, description: '可拖动排序、修改或增删。清空列表恢复默认。' },
        defaultValue: !demo ? [] : ENABLED_NAV_GROUPS.flatMap(g => g.items.map(i => ({ menu: g.id, en: i.label.en, zh: i.label.zh, href: i.href }))),
        fields: [
          { type: 'select', name: 'menu', label: '所属菜单', required: true,
            options: ENABLED_NAV_GROUPS.map(g => ({ label: g.label['zh-CN'], value: g.id })) },
          { type: 'text', name: 'en', required: true, label: '英文' }, text('zh', '中文'),
          link('href','目标地址'), { type: 'checkbox', name: 'hidden', label: '隐藏' },
        ] },
    ] },
    { label: '产品', admin: demo ? {} : { condition: () => false }, fields: [productFields('studio','DeltaRAG Studio'), productFields('cli','DeltaRAG-CLI'),
      productFields('seed','DeltaSeed'), productFields('prism','DeltaPrism')] },
    { label: '内容与订阅', fields: [
      pair('newsTitle','资讯页标题'), pair('catalog','产品总览标题'), pair('catalogIntro','产品总览说明'),
      pair('studioSummary','首页产品摘要'), pair('subscribeTitle','订阅标题'), pair('subscribeIntro','订阅说明'),
      pair('subscribeAction','订阅按钮'), toggle('showPrinciples','展示组织理念解读'),
      { type: 'array', name: 'sections', label: '自定义内容段落', admin: { description: '按页面添加，拖动调整顺序。显示在产品介绍下方或指南末尾。' },
        fields: [
          { type: 'select', name: 'target', label: '页面', required: true,
            options: ['studio','cli','seed','prism','organization','developers/studio','developers/cli','developers/seed','developers/prism','developers/feeds'] },
          pair('heading','标题'),
          { type: 'textarea', name: 'body', label: '正文 · EN' },
          { type: 'textarea', name: 'bodyZh', label: '正文 · 中文' },
          link('href','链接'), pair('action','链接文字'),
        ] },
    ] },
    { label: '成员', fields: [
      { name: 'allowMemberRegistration', type: 'checkbox', label: '允许新成员注册', defaultValue: false,
        admin: { description: '开启后，公开成员页允许访客用邮箱注册成员账号，并自动生成绑定的成员资料。关闭时仅管理员可在后台创建账号与成员资料。' } },
      { name: 'requireRegistrationInvite', type: 'checkbox', label: '注册需要邀请码', defaultValue: false,
        admin: { description: '开启后，注册成员时必须填写正确的邀请码。' } },
      { name: 'registrationInviteCode', type: 'textarea', label: '注册邀请码', maxLength: 500,
        access: { read: ({ req }) => isStaffUser(req.user), update: ({ req }) => isStaffUser(req.user) },
        admin: { description: '开启“注册需要邀请码”后生效。可填写一个或多个邀请码，用逗号或换行分隔；留空时无法完成注册。' } },
      { name: 'requireRegistrationApproval', type: 'checkbox', label: '管理员审批注册请求', defaultValue: false,
        admin: { description: '开启后，新注册账号进入待审批状态；管理员在“后台账号”中将审批状态改为“已通过”后才能登录。' } },
    ] },
    { label: '页脚与联系', fields: [
      { type: 'email', name: 'email', label: '联系邮箱', defaultValue: demo ? SITE_CONFIG.email : undefined },
      link('repository','组织 GitHub 主页', demo ? SITE_CONFIG.githubOrg : undefined), pair('footer','组织介绍'),
      text('copyright','版权行'), text('powered','技术支持署名'), toggle('showFooterNav','显示页脚导航'),
    ] },
  ] }],
}
