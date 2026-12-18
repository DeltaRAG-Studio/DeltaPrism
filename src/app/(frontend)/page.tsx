import React from 'react'
import { articles } from '@/lib/public-content'
import { DeltropyHome } from '@/components/home/deltropy-home'

export default async function HomePage() {
  const posts = await articles()
  return <DeltropyHome posts={posts} />
}
