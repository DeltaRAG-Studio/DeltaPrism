import { readdir,readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { getPayload } from 'payload'
import config from '../payload.config'
import { include,put,limit,type Files } from '../lib/vault/files'
import { planVault } from '../lib/vault/sync'

async function run() {
  const root=process.env.VAULT_DIR
  if (!root || !process.env.DATABASE_URL) throw Error('Set VAULT_DIR and DATABASE_URL')
  const files:Files=new Map()
  let size=0
  async function walk(base:string,folder='') {
    for (const entry of await readdir(join(base,folder),{withFileTypes:true})) {
      if (entry.name.startsWith('.') || entry.isSymbolicLink()) continue
      const path=folder ? folder+'/'+entry.name : entry.name
      if (entry.isDirectory()) await walk(base,path)
      else if (entry.isFile() && include(path)) {
        const bytes=await readFile(join(base,path))
        size+=bytes.length
        if (size>limit) throw Error('Vault exceeds 64 MB')
        put(files,path,bytes)
      }
    }
  }
  await walk(root)
  const client=await getPayload({config})
  try {
    const {plan,apply}=await planVault(client,files)
    for (const note of plan.notes) {
      console.log(note.change,note.path)
      for (const link of note.links) if (!link.path) console.warn('Unresolved:',link.target)
    }
    for (const asset of plan.assets) console.log(asset.change,'public media:',asset.path)
    if (process.env.VAULT_IMPORT==='drafts') console.log(await apply(plan.token))
    else console.log('Preview only. VAULT_IMPORT=drafts saves drafts and publicly accessible media.')
  } finally { await client.destroy() }
}
await run().catch(error=>{console.error(error);process.exit(1)})
