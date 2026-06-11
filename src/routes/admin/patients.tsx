import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { adminNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/admin/patients')({ component: Page })
function Page() { return <RoleShell title="Manage Patients" eyebrow="Admin Panel" nav={adminNav}><section className="panel table-panel">{['Request support tickets', 'Privacy controls', 'Emergency request audit'].map((item) => <div key={item}><strong>{item}</strong><span>Review queue</span><small>No fake patient names are displayed.</small></div>)}</section></RoleShell> }
