import { CustomSections } from '@/components/custom-sections'
import { StudioWorkspace } from '@/components/landing/studio-workspace'
import React from 'react'
import { getSnapshotChangelog } from '@/lib/changelog'
import { WaveHero } from '@/components/landing/wave-hero'
import { PromoVideo } from '@/components/landing/promo-video'
import { ContractDemo } from '@/components/landing/contract-demo'
import { EvidenceSection } from '@/components/landing/evidence-section'
import { FeaturedExperiments } from '@/components/landing/featured-experiments'
import { QuickstartSection } from '@/components/landing/quickstart-section'

export default function DeltaRAGProductPage() {
  const changelogEntries = getSnapshotChangelog()

  return (
    <>
      <WaveHero />
      <main className="overflow-x-clip">
        <CustomSections target="studio" />
      <PromoVideo />
        <ContractDemo />
        <StudioWorkspace />
        <EvidenceSection />
        <FeaturedExperiments />
        <QuickstartSection changelogEntries={changelogEntries} />
      </main>
    </>
  )
}
