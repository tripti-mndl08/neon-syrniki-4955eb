import { createFileRoute } from '@tanstack/react-router'
import { MetricCard, RoleShell } from '../../components/BloodLinkLayout'
import { adminNav, adminAnalytics } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/admin/dashboard')({ component: Page })
function Page() {
  return <RoleShell title="Admin Dashboard" eyebrow="Admin Panel" nav={adminNav} badge="Admin session: elevated controls"><section className="dashboard-grid"><MetricCard label="Donors" value="64,318" detail="Verification queue: 148" /><MetricCard label="Patients" value="22,906" detail="Active requests: 391" /><MetricCard label="Hospitals" value="526" detail="Pending approvals: 17" /><MetricCard label="Emergency Requests" value="7,384" detail="Fulfilled and monitored" /></section><section className="dashboard-grid">{adminAnalytics.map(([title, detail]) => <article className="panel" key={title}><h2>{title}</h2><p>{detail}</p></article>)}</section></RoleShell>
}
