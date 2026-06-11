import { createFileRoute } from '@tanstack/react-router'
import { FormField, RoleShell, SelectField, TextAreaField } from '../../components/BloodLinkLayout'
import { bloodGroups, patientNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/patient/request')({ component: Page })
function Page() {
  return <RoleShell title="Blood Request Form" eyebrow="Patient Module" nav={patientNav}><form className="form-grid panel"><SelectField label="Blood Group Required" options={bloodGroups} /><FormField label="Units Needed" type="number" /><FormField label="Hospital Name" /><FormField label="Location" /><SelectField label="Urgency Level" options={['Critical', 'Urgent', 'Normal']} /><TextAreaField label="Emergency Notes" /><button className="primary-button" type="button">Submit Request</button></form></RoleShell>
}
