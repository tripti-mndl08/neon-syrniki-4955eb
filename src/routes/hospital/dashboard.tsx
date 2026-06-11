import { createFileRoute } from '@tanstack/react-router'
import { CTA, MetricCard, RoleShell } from '../../components/BloodLinkLayout'
import { hospitalNav, hospitalRows } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/hospital/dashboard')({ component: Page })
function Page() {
  return <RoleShell title="Hospital Dashboard" eyebrow="Hospital Module" nav={hospitalNav} badge="Verified Hospital Badge active"><section className="dashboard-grid"><MetricCard label="Emergency Requests" value="18" detail="4 critical" /><MetricCard label="Managed Patients" value="126" detail="12 active cases" /><MetricCard label="Request Analytics" value="91%" detail="Match response SLA" /></section><section className="panel table-panel">{hospitalRows.map(([name, status, detail]) => <div key={name}><strong>{name}</strong><span>{status}</span><small>{detail}</small></div>)}<CTA to="/hospital/requests">Create Emergency Requests</CTA></section></RoleShell>
}
