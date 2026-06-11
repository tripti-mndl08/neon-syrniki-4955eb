import { createFileRoute } from '@tanstack/react-router'
import { FormField, RoleShell, SelectField } from '../../components/BloodLinkLayout'
import { bloodGroups, donorNav } from '../../lib/bloodlink-data'

export const Route = createFileRoute('/donor/profile')({ component: DonorProfile })

function DonorProfile() {
  return (
    <RoleShell title="Donor Registration Profile" eyebrow="Donor Module" nav={donorNav} badge="Donor verification status: pending review">
      <form className="form-grid panel">
        <FormField label="Full Name" />
        <FormField label="Age" type="number" />
        <SelectField label="Gender" options={['Female', 'Male', 'Non-binary', 'Prefer not to say']} />
        <SelectField label="Blood Group" options={bloodGroups} />
        <FormField label="Weight" type="number" />
        <FormField label="Location" />
        <FormField label="Last Donation Date" type="date" />
        <label className="toggle-row span-2"><input type="checkbox" defaultChecked /> Available for Emergency Donation</label>
        <button className="primary-button" type="button">Save donor profile</button>
      </form>
    </RoleShell>
  )
}
