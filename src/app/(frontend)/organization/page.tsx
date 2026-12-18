'use client'

import { heroText } from '@/config/hero'
import { CustomSections } from '@/components/custom-sections'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { useOptions } from '@/components/site-options'
import { useSite } from '@/components/theme-provider'
import { SITE_CONFIG } from '@/config/site'

import './organization.css'

const principles = [
  ['观察世界', 'Observe the world', '我们从人们每天遇到的问题出发。比如，一份标准更新了，昨天引用的条款今天还有效吗？', 'We start with everyday questions. When a standard changes, does the passage you cited yesterday still apply?'],
  ['留住变化', 'Preserve its changes', '我们把每次修订和它的来源一起保存，让读者能回到当时的版本，看清一个结论是怎么形成的。', 'We keep revisions together with their sources so readers can return to an earlier edition and retrace a decision.'],
  ['理解未来', 'Understand what comes next', '我们公开代码、实验方法和失败案例。你可以复现实验，指出遗漏，也可以提出下一个值得验证的问题。', 'We share code, methods and failures so others can reproduce our work, challenge assumptions and shape the next experiment.'],
]

const projects = [
  ['DeltaRAG Studio', '/product/deltarag', '并排阅读不同版本的文档，追踪引文，核对当时生效的原文。', 'Compare editions side by side and trace a citation to the text in effect at the time.'],
  ['DeltaRAG-CLI', '/products/cli', '在终端同步文档、检索历史版本，把重复操作写进脚本。', 'Sync documents and search past revisions from a terminal or a script.'],
  ['DeltaPrism', '/product/deltaprism', '把笔记、研究报告和产品动态发布到同一个多语言站点。', 'Publish notes, research and product news on one multilingual site.'],
  ['DeltaSeed', '/product/deltaseed', '从已有的账号、工作空间和计费模块开始搭建 SaaS 应用。', 'Build a SaaS application with accounts, workspaces and billing in place.'],
]

// Successive outlines of the same surface, sampled at different phases.
function Contours() {
  return <svg className="org-field" viewBox="-400 -400 800 800" aria-hidden="true">
    {Array.from({ length: 76 }, (_, i) => {
      const phase = i / 75
      const points = Array.from({ length: 180 }, (_, j) => {
        const a = j * Math.PI / 90
        const r = 104 + 210 * phase + 36 * Math.sin(3*a + 4*phase) + 17 * Math.cos(5*a - 3*phase)
        return [r*Math.cos(a) + 38*Math.sin(phase*6), r*Math.sin(a)].map(n => Math.round(n*10)/10).join(',')
      })
      return <polygon key={i} points={points.join(' ')} fill="none" stroke="currentColor"
        strokeOpacity={(.16 + .58 * Math.sin(phase * 5) ** 2).toFixed(3)} />
    })}
  </svg>
}

export default function OrganizationPage() {
  const { locale } = useSite()
  const { s, copy } = useOptions()
  const zh = locale.startsWith('zh')
  const name = s.organization || SITE_CONFIG.organization
  const email = s.email || SITE_CONFIG.email
  return <main className="org-page">
    <section className="org-hero">
      <Contours />
      <div className="org-wrap">
        <h1 className="dp-display">{zh ? '关于 ' : 'About '}{name}</h1>
        <p>{copy('tagline') || heroText[locale][0]}</p>
        <a href="#principles">{zh ? '认识我们' : 'Our story'} ↓</a>
      </div>
    </section>
    <section id="principles" className="org-wrap">
      <h2>{copy('mission') || heroText[locale][1]}</h2>
      <p className="org-intro">{zh
        ? name + ' 是一个开源工程团队。我们研究知识如何随时间变化，也为阅读、写作和软件开发打造工具。'
        : name + ' is an open-source engineering team. We study how knowledge changes over time and build tools for reading, publishing and software development.'}</p>
      {s.showPrinciples !== false && <div className="org-columns">
        {principles.map(([title,en,body,text]) => <article key={en}>
          <h3>{zh ? title : en}</h3><p>{zh ? body : text}</p>
        </article>)}
      </div>}
    </section>
    <CustomSections target="organization" />
    <section className="org-wrap">
      <h2>{zh ? '我们的产品' : 'Our products'}</h2>
      {projects.map(([title,url,body,en]) => <Link className="org-project" key={url} href={url}>
        <h3>{title}</h3><p>{zh ? body : en}</p><ArrowUpRight aria-hidden="true"/>
      </Link>)}
    </section>
    <section className="org-wrap org-contact">
      <h2>{zh ? '与我们交流' : 'Get in touch'}</h2>
      <a href={'mailto:' + email}>{email}</a>
      <a href={SITE_CONFIG.githubOrg}>GitHub ↗</a>
      <Link href="/experiments">{zh ? '实验中心' : 'Studies'} ↗</Link>
    </section>
  </main>
}
