import { createFileRoute } from '@tanstack/react-router'
import { ShieldCheck } from 'lucide-react'
import { RoleShell } from '../../components/BloodLinkLayout'
import { hospitalNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/hospital/verification')({ component: Page })
function Page() {
  return <RoleShell title="Verified Hospital Badge" eyebrow="Hospital Module" nav={hospitalNav} badge="Verified Hospital Badge active"><section className="panel center-panel"><ShieldCheck size={42} /><h2>Verification approved</h2><p>Hospital verification status is visible across request and matching workflows.</p></section></RoleShell>
}
