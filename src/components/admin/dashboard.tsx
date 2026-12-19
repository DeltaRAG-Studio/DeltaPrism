import Link from 'next/link'
import { ArrowUpRight, FileText, Images, LayoutTemplate, Mail, Megaphone, Plug, Settings2, UserCheck } from 'lucide-react'
import { demo } from '@/lib/preset'
import { McpInfo } from './mcp-info'
import { VaultManager } from './vault-manager'
import './dashboard.css'

const tasks = [
  ['站点设置', '品牌、首页、导航与页脚', 'globals/site-settings', Settings2],
  ['页面', '编辑页面与内容区块', 'collections/pages', LayoutTemplate],
  ['文章', '新闻、草稿与发布', 'collections/posts', FileText],
  ['媒体库', '拖放上传、管理附件', 'collections/media', Images],
  ['通知', '发布或定时展示首页通知', 'collections/announcements', Megaphone],
  ['订阅列表', '查看提交的订阅邮箱', 'collections/subscribers', Mail],
  ['后台账号', '成员账号与注册审批', 'collections/users', UserCheck],
  ['MCP 接入', '管理员 API Key 与接口地址', 'account', Plug],
] as const

export function Dashboard() {
  return <section className="dp-desk" aria-label="内容管理">
    <div className="dp-desk-head">
      <h2>{demo ? 'Deltropy 站点管理' : '站点管理'}</h2>
      <VaultManager/>
      <a href="/" target="_blank" rel="noopener noreferrer">查看网站 <ArrowUpRight size={15}/></a>
    </div>
    <div className="dp-desk-grid">
      {tasks.map(([label, hint, path, Icon]) =>
        <Link key={path} href={'/admin/' + path}>
          <Icon size={20} strokeWidth={1.6} aria-hidden="true"/>
          <strong>{label}</strong>
          <small>{demo && label === '页面' ? '组织介绍与开发者指南' :
            demo && label === '站点设置' ? '品牌、首页、导航与产品' : hint}</small>
        </Link>)}
    </div>
    <McpInfo/>
  </section>
}
