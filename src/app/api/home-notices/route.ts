import { announcements } from '@/lib/public-content'

export const dynamic = 'force-dynamic'

export async function GET() {
  return Response.json(await announcements(), { headers: { 'Cache-Control': 'no-store' } })
}
