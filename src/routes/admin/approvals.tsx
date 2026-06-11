import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { adminNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/admin/approvals')({ component: Page })
function Page() { return <RoleShell title="Approve Verification" eyebrow="Admin Panel" nav={adminNav}><section className="dashboard-grid"><article className="panel"><h2>Approve Donor Verification</h2><p>Medical eligibility, contact validation, and location confirmation.</p></article><article className="panel"><h2>Approve Hospital Verification</h2><p>License review, request authority, and emergency desk confirmation.</p></article></section></RoleShell> }
