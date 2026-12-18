'use client'

import React from 'react'
import { useSite } from '@/components/theme-provider'
import { SITE_CONFIG } from '@/config/site'
import { ProductShell } from '@/components/landing/product-shell'

export default function DeltaSeedProductPage() {
  const { locale } = useSite()
  const isZh = locale.startsWith('zh')

  return (
    <ProductShell
      title="DeltaSeed"
      lede={isZh
        ? '从第一个账号到多个团队。按需组合登录、工作空间、权限和计费模块，搭建自己的 SaaS 应用。'
        : 'Start with one account and grow to multiple teams. Assemble sign-in, workspaces, roles and billing for your SaaS application.'}
      kind="seed"
      actions={[
        {
          href: SITE_CONFIG.seedRepo,
          label: isZh ? '查看源码' : 'View source',
          external: true,
        },
        { href: '#start', label: isZh ? '本地启动' : 'Run locally' },
      ]}
      example={{
        heading: isZh ? "为两个团队搭建独立工作空间" : "Set up two teams in one application",
        steps: [
          {
            title: isZh ? "创建" : "Create",
            body: isZh ? "用首个账号完成平台初始化，为设计组和工程组各建一个工作空间。" : "Initialize the platform with the first account. Create separate workspaces for design and engineering.",
          },
          {
            title: isZh ? "邀请" : "Invite",
            body: isZh ? "邀请同事加入设计组，赋予只读角色。用受邀账号确认工作空间列表里只有设计组。" : "Invite a colleague to design as a viewer. Sign in with the invited account and check that only design appears in the workspace list.",
          },
          {
            title: isZh ? "验证" : "Verify",
            body: isZh ? "复制工程组的私有资源链接，用设计组账号打开。验证服务端拒绝访问，再检查只读账号无法修改设计组资源。" : "Open a private engineering resource with the design account. Check that the server denies access and that the viewer cannot edit design resources.",
          },
        ],
      }}
      blocks={[
        {
          kind: 'code',
          heading: isZh ? '在本机启动 DeltaSeed' : 'Run DeltaSeed locally',
          intro: isZh
            ? '首次注册的账号成为平台管理员。先仅绑定本机，启动后访问 http://127.0.0.1:8000 完成注册。'
            : 'The first registration becomes the platform administrator. Bind to loopback and register at http://127.0.0.1:8000.',
          samples: [{ code: `git clone ${SITE_CONFIG.seedRepo}.git
cd DeltaSeed
cp .env.example .env
DELTASEED_PORT=127.0.0.1:8000 docker compose up --build` }],
        },
        {
          kind: 'grid',
          heading: isZh ? '模块注册表' : 'Module registry',
          intro: isZh
            ? '关掉的模块不会挂上路由，请求会得到 404，而不是一个空壳页面。需要的能力用配置打开。'
            : 'A module that is off is not mounted. Requests to it return 404 instead of an empty screen. Turn a capability on in configuration when you need it.',
          items: [
            {
              title: 'identity',
              body: isZh
                ? '邮箱验证、密码重置、Passkey（WebAuthn）、GitHub / Google / OIDC 登录，以及条款确认门控。'
                : 'Email verification, password reset, passkeys (WebAuthn), GitHub, Google, and OIDC sign-in, plus a terms gate.',
            },
            {
              title: 'sso',
              body: isZh
                ? '按工作空间配置的企业 OIDC。邀请绑定首次登录，已有账号需要显式关联，会话限制在该工作空间内。'
                : 'Enterprise OIDC scoped to one workspace. Invitations bind the first sign-in, existing accounts link explicitly, and the session stays inside that workspace.',
            },
            {
              title: 'ai',
              body: isZh
                ? '会话可以持久化。提供与 OpenAI 兼容的流式 /api/v1/chat/completions，并按租户记录用量。'
                : 'Conversations can be stored. An OpenAI-compatible streaming /api/v1/chat/completions endpoint meters usage per tenant.',
            },
            {
              title: 'billing',
              body: isZh
                ? '每个工作空间走 Stripe Checkout 和托管账单门户。签名 Webhook 是唯一可以改写付费状态的入口。'
                : 'Each workspace uses Stripe Checkout and the hosted billing portal. A signed webhook is the only writer of paid state.',
            },
          ],
        },
        {
          kind: 'grid',
          heading: isZh ? '底座里一并带上的部分' : 'What else the base carries',
          items: [
            {
              title: isZh ? '工作空间与角色' : 'Workspaces and roles',
              body: isZh
                ? '成员、邀请和 API Key 都落在工作空间上，而不是挂在单个用户账号下。'
                : 'Members, invitations, and API keys belong to a workspace rather than to a single user account.',
            },
            {
              title: isZh ? '内容寻址的文件' : 'Content-addressed files',
              body: isZh
                ? '上传文件按内容寻址存放，同一份字节不会因为重复上传再存一遍。'
                : 'Uploaded files are stored by content hash, so the same bytes are not written twice.',
            },
            {
              title: isZh ? '技术栈' : 'Stack',
              body: isZh
                ? '服务端是 FastAPI，界面是 React 19 与 Tailwind。模块边界按路由注册，而不是按页面文案区分。'
                : 'The server is FastAPI. The interface is React 19 and Tailwind. Module boundaries are route registrations, not labels on a page.',
            },
            {
              title: isZh ? '用量记录' : 'Usage tracking',
              body: isZh
                ? '按工作空间记录调用量，方便团队核对哪些请求计入了自己的用量。'
                : 'Record usage by workspace so each team can account for its own requests.',
            },
          ],
        },
      ]}
    />
  )
}
