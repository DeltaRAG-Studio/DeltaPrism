import type { NextConfig } from 'next'
import { withPayload } from '@payloadcms/next/withPayload'

const nextConfig: NextConfig = {
  output: 'standalone',
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/changelog.html', destination: '/changelog', permanent: true },
      { source: '/experiments/index.html', destination: '/experiments', permanent: true },
      {
        source: '/experiments/:study(stage0|exp10|exp[1-9]).html',
        destination: '/experiments/:study',
        permanent: true,
      },
    ]
  },
  images: {
    unoptimized: true,
  },
  // `next dev` otherwise writes a managed block into AGENTS.md.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

export default withPayload(nextConfig)
