import type { Payload } from 'payload'
import type { VaultJob } from '@/payload-types'
import { gitArchive,source } from './archive'
import { VaultError, validPath } from './files'
import { seal,unseal } from './git'
import { planVault } from './sync'
import type { Schedule } from './types'

const minutesFromNow=(minutes:number)=>new Date(Date.now()+minutes*60000).toISOString()
export async function locked<T>(client:Payload,run:()=>Promise<T>) {
  const conn=await client.db.pool.connect()
  let held=false
  try {
    held=(await conn.query('SELECT pg_try_advisory_lock(87624013) AS locked')).rows[0].locked
    if (!held) throw new VaultError('另一个 Vault 操作正在执行，请稍后重试')
    return await run()
  } finally {
    try { if (held) await conn.query('SELECT pg_advisory_unlock(87624013)') }
    finally { conn.release() }
  }
}
async function find(client:Payload,owner:number) {
  const {docs}=await client.find({collection:'vault-jobs',where:{owner:{equals:owner}},showHiddenFields:true,depth:0,limit:1})
  return docs[0]
}
function info(job?:VaultJob):Schedule|null {
  if (!job) return null
  return {repo:job.repo,ref:job.ref || '',folder:job.folder || '',minutes:job.minutes,
    allowMedia:!!job.allowMedia,autoPublish:!!job.autoPublish,privateRepo:!!job.credential,nextRun:job.nextRun,
    result:job.result || '',lastRun:job.lastRun || ''}
}
export async function useSaved(client:Payload,owner:number,form:FormData) {
  if (form.get('mode')!=='git' || form.get('credential') || form.get('saved')!=='yes') return
  const job=await find(client,owner)
  if (!job || job.repo!==form.get('repo')) throw new VaultError('仓库已修改，请重新提供令牌')
  form.set('credential',unseal(job.credential || '',owner,job.repo))
}
export async function schedule(client:Payload,owner:number,action:string,form:FormData) {
  const job=await find(client,owner)
  if (action==='status') return info(job)
  if (action==='remove') {
    if (job) await client.delete({collection:'vault-jobs',id:job.id})
    return null
  }
  if (action==='run') {
    if (!job) throw new VaultError('尚未设置同步任务')
    return info(await execute(client,job))
  }
  const repo=String(form.get('repo') || '').trim()
  const ref=String(form.get('ref') || '').trim()
  const folder=String(form.get('folder') || '').trim().replace(/\/+$/,'')
  if(folder) validPath(folder)
  gitArchive(repo,ref)
  const minutes=Number(form.get('minutes'))
  if (!Number.isInteger(minutes) || minutes<5 || minutes>43200) throw new VaultError('同步周期应为 5 到 43200 分钟')
  await useSaved(client,owner,form)
  const credential=seal(String(form.get('credential') || '').trim(),owner,repo)
  const data={owner,repo,folder,ref,minutes,credential,allowMedia:form.get('allowMedia')==='yes',
    autoPublish:form.get('autoPublish')==='yes',nextRun:minutesFromNow(minutes),lastRun:null,result:'等待首次同步'}
  const saved=job ? await client.update({collection:'vault-jobs',id:job.id,data,depth:0,showHiddenFields:true})
    : await client.create({collection:'vault-jobs',data,depth:0,showHiddenFields:true})
  return info({...saved,credential})
}

async function execute(client:Payload,job:VaultJob) {
  let result:string
  try {
    const owner=typeof job.owner==='number'?job.owner:job.owner.id
    const form=new FormData()
    form.set('mode','git')
    form.set('repo',job.repo)
    form.set('folder',job.folder || '')
    form.set('ref',job.ref || '')
    form.set('credential',unseal(job.credential || '',owner,job.repo))
    const {plan,apply}=await planVault(client,await source(form),{publish:!!job.autoPublish})
    const conflicts=[...plan.notes,...plan.assets].filter(x=>x.change==='conflict')
    const saved=await apply(plan.token,{},!!job.allowMedia)
    result=`${job.autoPublish?'已发布':'草稿'} ${saved.notes} · 附件 ${saved.assets} · 冲突 ${conflicts.length}`
    if (conflicts.length) result+=' · '+conflicts.slice(0,6).map(x=>x.path).join('、')
    if (!job.allowMedia && plan.assets.length) result+=' · 已关闭附件同步'
  } catch(e) {result=e instanceof VaultError ? '失败 · '+e.message : '同步中断，请重新预览'}
  const updated=await client.update({collection:'vault-jobs',id:job.id,depth:0,
    data:{lastRun:new Date().toISOString(),nextRun:minutesFromNow(job.minutes),result}})
  return {...updated,credential:job.credential}
}

export async function dueJobs(client:Payload) {
  const due={nextRun:{less_than_equal:new Date().toISOString()}}
  const {docs}=await client.find({collection:'vault-jobs',where:due,select:{nextRun:true},limit:10,sort:'nextRun'})
  for (const {id} of docs) await locked(client,async()=>{
    const job=await client.findByID({collection:'vault-jobs',id,depth:0,showHiddenFields:true})
    if (Date.parse(job.nextRun)<=Date.now()) await execute(client,job)
  })
}
