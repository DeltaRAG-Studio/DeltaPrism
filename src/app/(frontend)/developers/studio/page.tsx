import { Guide } from '../guide'
import { readPresetPage } from '@/lib/preset-pages'

export default async function Page() {
  return <Guide page={await readPresetPage('studio')} />
}
