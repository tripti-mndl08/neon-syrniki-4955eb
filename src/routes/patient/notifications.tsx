import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { notifications, patientNav } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/patient/notifications')({ component: Page })
function Page() {
  return <RoleShell title="Notifications" eyebrow="Patient Module" nav={patientNav}><section className="panel notification-list">{notifications.map((item) => <p key={item}>{item}</p>)}</section></RoleShell>
}
