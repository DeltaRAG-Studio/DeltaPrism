import { createTransport } from 'nodemailer'
import { createHmac } from 'node:crypto'
import type { Payload, CollectionAfterChangeHook } from 'payload'
import { unseal } from './vault/git'
import { siteUrl } from './preset'

export async function mailer(client: Payload, publication = false, requireEnabled = true) {
  const m = await client.findGlobal({slug:'mail-settings',showHiddenFields:true})
  if ((requireEnabled && !m.enabled) || !m.host || !m.sender || !m.port || (publication && !m.notify)) return
  const binding = [m.host,m.port,m.username,m.secure].join('|')
  const transport = createTransport({
    host:m.host, port:m.port, secure:!!m.secure, requireTLS:true,
    auth:m.username ? {user:m.username,pass:unseal(m.credential || '',0,'smtp:'+binding)} : undefined,
    connectionTimeout:10000, greetingTimeout:10000, socketTimeout:20000,
  })
  return (to:string,subject:string,text:string) => transport.sendMail({from:m.sender!,to,subject,text})
}

export function removal(id:number,email:string) {
  return createHmac('sha256',process.env.PAYLOAD_SECRET!).update('unsubscribe:'+id+':'+email).digest('hex')
}

export const announce: CollectionAfterChangeHook = async ({doc,previousDoc,req,context}) => {
  if (doc._status !== 'published' || previousDoc?._status === 'published' || context.seed) return
  try {
    const send = await mailer(req.payload,true)
    if (!send) return
    const base = siteUrl(await req.payload.findGlobal({slug:'site-settings',depth:0}))
    const {docs} = await req.payload.find({collection:'subscribers',pagination:false,where:{active:{equals:true}}})
    for (const {id,email,locale} of docs) {
      const label = locale?.startsWith('zh') ? '退订' : 'Unsubscribe'
      const url = base+'/news/'+encodeURIComponent(doc.slug)
      const stop = base+'/api/subscribe?id='+id+'&remove='+removal(id,email)
      try {
        await send(email,doc.title,[doc.excerpt,url,label+' '+stop].join('\n\n'))
      } catch {
        req.payload.logger.error('Newsletter delivery failed for subscriber '+id)
      }
    }
  } catch {
    req.payload.logger.error('Newsletter unavailable. Check SMTP settings.')
  }
}
