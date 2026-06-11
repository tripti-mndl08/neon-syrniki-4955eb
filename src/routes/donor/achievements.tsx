import { createFileRoute } from '@tanstack/react-router'
import { Trophy } from 'lucide-react'
import { RoleShell } from '../../components/BloodLinkLayout'
import { badgeLevels, donorNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/donor/achievements')({ component: Page })
function Page() {
  return <RoleShell title="Achievements" eyebrow="Donor Module" nav={donorNav}><section className="dashboard-grid">{badgeLevels.map(([label, points]) => <article className={`panel achievement ${Number(points) <= 700 ? 'unlocked' : ''}`} key={label}><Trophy size={28} /><h2>{label}</h2><p>{points} points required</p></article>)}</section></RoleShell>
}
