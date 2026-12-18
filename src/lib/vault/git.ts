import { createCipheriv,createDecipheriv,hkdfSync,randomBytes } from 'node:crypto'
import { VaultError } from './files'

function key() {
  const secret=process.env.PAYLOAD_SECRET
  if (!secret || secret.length<32 || secret.startsWith('replace-with-') || secret==='deltaprism-dev-secret-replace-in-production')
    throw new VaultError('保存私有任务前请配置 PAYLOAD_SECRET')
  return Buffer.from(hkdfSync('sha256',secret,'DeltaPrism','vault/git/v1',32))
}
export function seal(token:string,owner:number,repo:string) {
  if (!token) return ''
  const iv=randomBytes(12)
  const cipher=createCipheriv('aes-256-gcm',key(),iv)
  cipher.setAAD(Buffer.from(JSON.stringify([owner,repo])))
  return Buffer.concat([iv,cipher.update(token),cipher.final(),cipher.getAuthTag()]).toString('base64')
}
export function unseal(secret:string,owner:number,repo:string) {
  if (!secret) return ''
  try {
    const data=Buffer.from(secret,'base64')
    const cipher=createDecipheriv('aes-256-gcm',key(),data.subarray(0,12))
    cipher.setAAD(Buffer.from(JSON.stringify([owner,repo])))
    cipher.setAuthTag(data.subarray(-16))
    return Buffer.concat([cipher.update(data.subarray(12,-16)),cipher.final()]).toString()
  } catch {throw new VaultError('令牌无法解密，请重新填写并保存')}
}

export async function download(url:string,token:string) {
  const gitHub=url.startsWith('https://codeload.github.com/')
  if (!gitHub && !url.startsWith('https://gitlab.com/api/v4/projects/')) throw new VaultError('不支持该 Git 主机')
  const headers:Record<string,string>={}
  if (token && gitHub) {
    const [,owner,project,,...ref]=new URL(url).pathname.split('/')
    url='https://api.github.com/repos/'+owner+'/'+project+'/zipball/'+encodeURIComponent(ref.join('/'))
    headers.Authorization='Bearer '+token
  } else if (token) headers['PRIVATE-TOKEN']=token
  const options={redirect:'manual',signal:AbortSignal.timeout(30000),cache:'no-store'} as const
  try {
    let res=await fetch(url,{...options,headers})
    if (gitHub && token && res.status===302) {
      const location=new URL(res.headers.get('location') || '')
      if (location.origin!=='https://codeload.github.com' || location.username || location.password) throw Error()
      // The signed archive URL does not need the repository credential.
      res=await fetch(location,options)
    }
    if (res.ok && res.body) return res.body
  } catch { /* Do not expose signed URLs or request headers in logs. */ }
  throw new VaultError('无法下载仓库，请检查仓库地址、分支、令牌读取权限及网络')
}
