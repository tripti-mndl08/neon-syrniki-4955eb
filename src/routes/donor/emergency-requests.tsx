import { createFileRoute } from '@tanstack/react-router'
import { RequestCard, RoleShell } from '../../components/BloodLinkLayout'
import { donorNav, emergencyRequests } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/donor/emergency-requests')({ component: Page })
function Page() {
  return <RoleShell title="Emergency Requests" eyebrow="Donor Module" nav={donorNav}><section className="request-list">{emergencyRequests.map((request) => <RequestCard key={request.city} request={request} />)}</section></RoleShell>
}
