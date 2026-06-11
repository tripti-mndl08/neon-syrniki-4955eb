import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { adminNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/admin/reports')({ component: Page })
function Page() { return <RoleShell title="Manage Reports" eyebrow="Admin Panel" nav={adminNav}><section className="panel table-panel">{['Donation compliance report', 'Emergency response report', 'Verification audit report'].map((item) => <div key={item}><strong>{item}</strong><span>Ready to export</span><small>CSV/PDF endpoints can be attached to Netlify Functions.</small></div>)}</section></RoleShell> }
