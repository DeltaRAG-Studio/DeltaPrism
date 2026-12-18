import React from 'react'
import { notFound } from 'next/navigation'
import { articles, articleBody } from '@/lib/public-content'
import { ArticleReader } from '@/components/news/article-reader'

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const posts = await articles()
  const post = posts.find(p => p.slug === slug)
  if (!post) notFound()
  const related = posts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2)
  return <ArticleReader post={{ ...post, ...await articleBody(slug) }} related={related} />
}
