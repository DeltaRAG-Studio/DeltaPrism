'use client'

import { useEffect, useState } from 'react'

export function McpInfo() {
  const [origin, setOrigin] = useState('')
  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])
  if (!origin) return null
  return (
    <div className="dp-mcp-info" aria-label="MCP 服务">
      <strong>MCP 服务</strong>
      <span>Streamable HTTP：<code>{origin}/api/mcp</code></span>
      <span>SSE：<code>{origin}/api/mcp/sse</code></span>
      <span>请求头：<code>Authorization: Bearer &lt;管理员 API Key&gt;</code>，在「后台账号」编辑管理员账号生成</span>
    </div>
  )
}
