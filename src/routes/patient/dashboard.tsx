import { createFileRoute } from '@tanstack/react-router'
import { CTA, MetricCard, RoleShell } from '../../components/BloodLinkLayout'
import { patientNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/patient/dashboard')({ component: Page })
function Page() {
  return <RoleShell title="Patient Dashboard" eyebrow="Patient Module" nav={patientNav}><section className="dashboard-grid"><MetricCard label="Open Requests" value="2" detail="One critical request in matching" /><MetricCard label="Matched Donors" value="9" detail="Sorted by distance and eligibility" /><MetricCard label="Fulfillment Status" value="68%" detail="Hospital confirmation pending" /></section><section className="panel"><h2>Create, track, and review requests</h2><p>Patients can create blood requests, track request status, view matched donors, review emergency request history, and receive notifications.</p><CTA to="/patient/request">Create Blood Request</CTA></section></RoleShell>
}
