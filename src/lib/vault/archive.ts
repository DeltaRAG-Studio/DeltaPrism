import { download } from './git'
import { crc32 } from 'node:zlib'
import { fromBufferPromise } from 'yauzl'
import { ZipFile } from 'yazl'
import { include, put, validPath, VaultError, limit, type Files } from './files'

export async function collect(input:AsyncIterable<Uint8Array|string>,max=limit) {
  const blocks:Buffer[]=[]
  let total=0
  for await (const chunk of input) {
    total+=chunk.length
    if (total>max) throw new VaultError('文件总量超过限制')
    blocks.push(Buffer.from(chunk))
  }
  return Buffer.concat(blocks)
}
export async function pack(files:Files) {
  const zip=new ZipFile()
  for (const [path,bytes] of files) zip.addBuffer(bytes,'Vault/'+validPath(path))
  const output=collect(zip.outputStream)
  zip.end()
  return output
}
export async function unpack(bytes:Buffer,strip:boolean) {
  const files:Files=new Map()
  try {
    const zip=await fromBufferPromise(bytes,{strictFileNames:true})
    if (zip.entryCount>4000) throw new VaultError('压缩包条目过多')
    let total=0
    const entries=[]
    for await (const entry of zip.eachEntry()) {
      if (entry.fileName.endsWith('/')) continue
      const path=validPath(entry.fileName)
      if (!include(path)) continue
      if (entry.isEncrypted() || (entry.externalFileAttributes>>>16 & 0xf000)===0xa000)
        throw new VaultError('不支持加密文件或符号链接')
      total+=entry.uncompressedSize
      if (total>limit) throw new VaultError('解压后不能超过 64 MB')
      entries.push(entry)
    }
    const root=entries[0]?.fileName.split('/')[0]+'/'
    const offset=strip && entries.every(e=>e.fileName.startsWith(root)) ? root.length : 0
    for (const entry of entries) {
      const data=await collect(await zip.openReadStreamPromise(entry),entry.uncompressedSize)
      if (crc32(data)!==entry.crc32) throw new VaultError('ZIP 文件校验失败 '+entry.fileName)
      put(files,entry.fileName.slice(offset),data)
    }
    return files
  } catch (e) {
    if (e instanceof VaultError) throw e
    throw new VaultError('无法读取 ZIP，请检查压缩包及内部路径')
  }
}

export function gitArchive(repo:string,ref:string) {
  const match=repo.trim().match(/^https:\/\/(github\.com|gitlab\.com)\/([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/i)
  const branch=ref.trim() || 'HEAD'
  if (!match || !/^[\w.-]+(?:\/[\w.-]+)*$/.test(branch) ||
    [...match.slice(2),...branch.split('/')].some(x=>/^\.+$/.test(x)))
    throw new VaultError('请填写 GitHub 或 GitLab 仓库 HTTPS 地址及有效分支')
  const [,host,owner,project]=match
  return host.toLowerCase()==='github.com'
    ? 'https://codeload.github.com/'+owner+'/'+project+'/zip/'+branch
    : 'https://gitlab.com/api/v4/projects/'+encodeURIComponent(owner+'/'+project)+'/repository/archive.zip'+
      (ref.trim()?'?sha='+encodeURIComponent(branch):'')
}
export async function source(form:FormData) {
  const mode=form.get('mode')
  if (mode==='git') {
    const url=gitArchive(String(form.get('repo') || ''),String(form.get('ref') || ''))
    const body=await download(url,String(form.get('credential') || '').trim())
    const all=await unpack(await collect(body as unknown as AsyncIterable<Uint8Array>),true)
    const folder=String(form.get('folder') || '').trim().replace(/\/+$/,'')
    if (!folder) return all
    const prefix=validPath(folder)+'/'
    return new Map([...all].filter(([p])=>p.startsWith(prefix)).map(([p,b])=>[p.slice(prefix.length),b]))
  }
  const files:Files=new Map()
  const input=form.getAll('files')
  const paths=form.getAll('paths')
  for (const [i,file] of input.entries()) {
    if (typeof file==='string') throw new VaultError('请上传文件')
    const bytes=Buffer.from(await file.arrayBuffer())
    if (mode==='zip') return unpack(bytes,form.get('strip')==='true')
    if (mode!=='folder' || !paths[i]) throw new VaultError('缺少文件路径')
    put(files,String(paths[i]),bytes)
  }
  return files
}
