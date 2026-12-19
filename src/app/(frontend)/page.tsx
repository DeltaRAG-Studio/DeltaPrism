import { demo } from '@/lib/preset'
import React from 'react'
import { PlainHome } from '@/components/plain-site'
import { announcements, articles } from '@/lib/public-content'
import { DeltropyHome } from '@/components/home/deltropy-home'

export default async function HomePage() {
  const [posts, notices] = await Promise.all([articles(), announcements()])
  return demo ? <DeltropyHome posts={posts} notices={notices} /> : <PlainHome posts={posts} notices={notices}/>
}
