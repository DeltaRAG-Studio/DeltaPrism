import { NextResponse } from 'next/server'
import { searchSite, type SearchHit } from '@/lib/search'

export type { SearchHit }

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const hits = await searchSite(searchParams.get('q') || '', searchParams.get('lang') || 'en')
  return NextResponse.json({ hits })
}
