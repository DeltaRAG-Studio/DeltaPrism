'use client'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="zh-CN">
      <body style={{
        margin: 0,
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: '#0c0e13',
        color: '#f4f6ff',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
        textAlign: 'center',
      }}>
        <main style={{ padding: '48px 24px' }}>
          <div style={{ fontSize: 'clamp(88px, 20vw, 180px)', fontWeight: 600, lineHeight: .85, letterSpacing: '-.06em', color: '#91aeff' }}>500</div>
          <h1 style={{ margin: '28px 0 0', fontSize: 'clamp(24px, 4vw, 38px)', fontWeight: 500 }}>
            服务暂时出错
          </h1>
          <p style={{ margin: '14px auto 0', maxWidth: '30rem', fontSize: 15, lineHeight: 1.7, color: '#b3bed3' }}>
            Something went wrong. Please try again in a moment.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12, marginTop: 28 }}>
            <button type="button" onClick={() => reset()} style={{
              minHeight: 44, padding: '0 22px', borderRadius: 999, border: 0, cursor: 'pointer',
              background: '#f4f6ff', color: '#0c0e13', fontSize: 14, fontWeight: 500,
            }}>
              重试 / Try again
            </button>
            <a href="/" style={{
              display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 22px',
              borderRadius: 999, border: '1px solid #2a303d', color: '#f4f6ff', fontSize: 14,
              fontWeight: 500, textDecoration: 'none',
            }}>
              返回首页 / Back home
            </a>
          </div>
        </main>
      </body>
    </html>
  )
}
