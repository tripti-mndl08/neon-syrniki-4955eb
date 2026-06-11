import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { adminNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/admin/hospitals')({ component: Page })
function Page() { return <RoleShell title="Manage Hospitals" eyebrow="Admin Panel" nav={adminNav}><section className="panel table-panel">{['Hospital verification', 'Partner status', 'Blood bank connection'].map((item) => <div key={item}><strong>{item}</strong><span>Operational</span><small>Hospital names are represented only after verification.</small></div>)}</section></RoleShell> }
