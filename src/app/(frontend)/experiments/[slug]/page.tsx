import React from 'react'
import { notFound } from 'next/navigation'
import { getStudyData, STUDY_SLUGS } from '@/lib/content/studies'
import { StudyViewer } from '@/components/studies/study-viewer'

export function generateStaticParams() {
  return STUDY_SLUGS.map((slug) => ({ slug }))
}

export default async function StudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const study = getStudyData(slug)
  if (!study) notFound()
  return <StudyViewer study={study} />
}
