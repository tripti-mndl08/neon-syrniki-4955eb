import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { patientNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/patient/history')({ component: Page })
function Page() {
  return <RoleShell title="Emergency Request History" eyebrow="Patient Module" nav={patientNav}><section className="panel timeline">{['Critical O+ request · matched donors found', 'Urgent AB- request · hospital verification complete', 'Normal B+ request · fulfilled by blood bank partner'].map((item) => <p key={item}>{item}</p>)}</section></RoleShell>
}
