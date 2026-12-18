export async function register() {
  if (process.env.NEXT_RUNTIME!=='nodejs' || !process.env.DATABASE_URL || process.env.DATABASE_URL.includes('build:build@')) return
  const state=globalThis as typeof globalThis & { vaultTimer?:NodeJS.Timeout }
  if (state.vaultTimer) clearInterval(state.vaultTimer)
  let busy=false
  state.vaultTimer=setInterval(async()=>{
    if (busy) return
    busy=true
    try {
      const { getPayload }=await import('payload')
      const { default:config }=await import('./payload.config')
      const { dueJobs }=await import('./lib/vault/jobs')
      await dueJobs(await getPayload({config}))
    } catch {console.error('Vault scheduler: unable to check due jobs. Retrying in 30s.')}
    finally {busy=false}
  },30000)
  state.vaultTimer.unref()
}
