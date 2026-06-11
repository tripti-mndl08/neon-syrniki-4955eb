import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { adminNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/admin/donors')({ component: Page })
function Page() { return <RoleShell title="Manage Donors" eyebrow="Admin Panel" nav={adminNav}><section className="panel table-panel">{['Verification review', 'Eligibility audit', 'Emergency availability changes'].map((item) => <div key={item}><strong>{item}</strong><span>Admin action available</span><small>Personal donor names are hidden in this mock.</small></div>)}</section></RoleShell> }
