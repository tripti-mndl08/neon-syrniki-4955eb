import { createFileRoute } from '@tanstack/react-router'
import { RequestCard, RoleShell } from '../../components/BloodLinkLayout'
import { adminNav, emergencyRequests } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/admin/emergencies')({ component: Page })
function Page() { return <RoleShell title="Monitor Emergency Requests" eyebrow="Admin Panel" nav={adminNav}><section className="request-list">{emergencyRequests.map((request) => <RequestCard key={request.city} request={request} />)}</section></RoleShell> }
