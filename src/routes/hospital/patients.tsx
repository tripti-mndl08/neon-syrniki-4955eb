import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { hospitalNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/hospital/patients')({ component: Page })
function Page() {
  return <RoleShell title="Manage Patients" eyebrow="Hospital Module" nav={hospitalNav}><section className="panel table-panel">{['Patient intake queue', 'Matched donor review', 'Discharge and completion confirmation'].map((item) => <div key={item}><strong>{item}</strong><span>Operational workflow</span><small>No personal patient data is shown in the mock interface.</small></div>)}</section></RoleShell>
}
