import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { donorNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/donor/wallet')({ component: Page })
function Page() {
  return <RoleShell title="Points Wallet" eyebrow="Donor Module" nav={donorNav}><section className="panel"><h2>700 points</h2><p>Every successful donation adds 100 points after verification. Next milestone: Platinum Donor Badge.</p><div className="progress-wrap"><span style={{ width: '58%' }} /></div></section></RoleShell>
}
