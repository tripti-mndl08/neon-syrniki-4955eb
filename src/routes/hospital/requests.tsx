import { createFileRoute } from '@tanstack/react-router'
import { FormField, RoleShell, SelectField, TextAreaField } from '../../components/BloodLinkLayout'
import { bloodGroups, hospitalNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/hospital/requests')({ component: Page })
function Page() {
  return <RoleShell title="Create Emergency Requests" eyebrow="Hospital Module" nav={hospitalNav}><form className="form-grid panel"><SelectField label="Blood Group Required" options={bloodGroups} /><FormField label="Units Needed" type="number" /><FormField label="Patient Reference" /><FormField label="Hospital Wing" /><SelectField label="Urgency Level" options={['Critical', 'Urgent', 'Normal']} /><TextAreaField label="Clinical Notes" /><button className="primary-button" type="button">Create Emergency Request</button></form></RoleShell>
}
