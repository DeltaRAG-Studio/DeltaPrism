import { members, settings } from '@/lib/public-content'
import { Directory } from './directory'

export default async function MembersPage() {
  const [people, site] = await Promise.all([members(), settings()])
  return (
    <Directory
      people={people}
      registrationOpen={Boolean(site.allowMemberRegistration)}
      requireInvite={Boolean(site.requireRegistrationInvite)}
      requireApproval={Boolean(site.requireRegistrationApproval)}
    />
  )
}
