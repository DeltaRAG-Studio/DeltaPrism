import { demo } from '@/lib/preset'
import React from 'react'
import { PlainHome } from '@/components/plain-site'
import { articles } from '@/lib/public-content'
import { DeltropyHome } from '@/components/home/deltropy-home'

export default async function HomePage() {
  const posts = await articles()
  return demo ? <DeltropyHome posts={posts} /> : <PlainHome posts={posts}/>
}
