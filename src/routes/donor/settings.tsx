import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { donorNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/donor/settings')({ component: Page })
function Page() {
  return <RoleShell title="Settings" eyebrow="Donor Module" nav={donorNav}><section className="settings-grid"><article className="panel"><h2>Profile Picture</h2><p>Upload-ready profile image control.</p></article><article className="panel"><h2>Contact Information</h2><p>Email, phone, and emergency contact preferences.</p></article><article className="panel"><h2>Location Preferences</h2><p>Preferred radius and city matching controls.</p></article><article className="panel"><h2>Notification Preferences</h2><p>Push, email, and SMS-ready toggles.</p></article><article className="panel"><h2>Privacy Controls</h2><p>Limit visibility until a verified emergency request is matched.</p></article></section></RoleShell>
}
