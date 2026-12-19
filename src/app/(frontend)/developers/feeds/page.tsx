import { Guide } from '../guide'
import { readPresetPage, withFeedsOrigin } from '@/lib/preset-pages'
import { settings } from '@/lib/public-content'
import { siteUrl } from '@/lib/preset'

export default async function Page() {
  const [page, site] = await Promise.all([readPresetPage('feeds'), settings()])
  return <Guide page={withFeedsOrigin(page, siteUrl(site))} />
}
