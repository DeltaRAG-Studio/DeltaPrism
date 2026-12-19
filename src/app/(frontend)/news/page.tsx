import { NewsSkeleton } from '@/components/pending'
import React, { Suspense } from 'react'
import { articles } from '@/lib/public-content'
import { NewsIndex } from '@/components/news/news-index'

export default async function NewsPage() {
  const posts = await articles()
  return (
    <Suspense fallback={<NewsSkeleton/>}>
      <NewsIndex posts={posts} />
    </Suspense>
  )
}
