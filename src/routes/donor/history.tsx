import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { donorNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/donor/history')({ component: Page })
function Page() {
  return <RoleShell title="Donation History" eyebrow="Donor Module" nav={donorNav}><section className="panel timeline"><h2>Approved donations</h2>{['Apr 18, 2026 · 100 points earned', 'Jan 07, 2026 · hospital verified', 'Sep 22, 2025 · next eligibility calculated'].map((item) => <p key={item}>{item}</p>)}</section></RoleShell>
}
