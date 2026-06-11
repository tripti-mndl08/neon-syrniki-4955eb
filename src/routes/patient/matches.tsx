import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { donorSearchResults, patientNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/patient/matches')({ component: Page })
function Page() {
  return <RoleShell title="Matching Results" eyebrow="Patient Module" nav={patientNav}>{donorSearchResults.map((donor) => <article className="panel match-row" key={donor.bloodGroup}><span className="blood-badge">{donor.bloodGroup}</span><strong>{donor.location}</strong><span>{donor.availability}</span><small>{donor.verification}</small></article>)}</RoleShell>
}
