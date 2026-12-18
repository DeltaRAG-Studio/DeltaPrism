import React from 'react'
import { getAllStudies } from '@/lib/content/studies'
import { HubView } from '@/components/studies/hub-view'

export default function ExperimentsPage() {
  const studies = getAllStudies()
  return <HubView studies={studies} />
}
