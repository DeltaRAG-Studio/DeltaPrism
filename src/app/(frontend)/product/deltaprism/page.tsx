import { getDeltaprismChangelog } from '@/lib/changelog'
import DeltaPrismProductContent from './product-page'

export default function DeltaPrismProductPage() {
  return <DeltaPrismProductContent changelogEntries={getDeltaprismChangelog()} />
}
