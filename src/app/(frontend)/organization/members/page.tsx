import { members } from '@/lib/public-content'
import { Directory } from './directory'

export default async function MembersPage() {
  return <Directory people={await members()}/>
}
