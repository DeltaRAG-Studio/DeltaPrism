import { readPresetPage } from '@/lib/preset-pages'
import { OrganizationPage } from './organization'

export default async function Page() {
  return <OrganizationPage page={await readPresetPage('organization')} />
}
