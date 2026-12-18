import React, { Suspense } from 'react'
import { articles } from '@/lib/public-content'
import { NewsIndex } from '@/components/news/news-index'

export default async function NewsPage() {
  const posts = await articles()
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-6 py-20 text-sm text-[var(--dim)]">Loading...</div>}>
      <NewsIndex posts={posts} />
    </Suspense>
  )
}
