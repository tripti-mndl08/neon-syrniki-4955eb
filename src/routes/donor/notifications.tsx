import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { donorNav, notifications } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/donor/notifications')({ component: Page })
function Page() {
  return <RoleShell title="Notifications" eyebrow="Donor Module" nav={donorNav}><section className="panel notification-list">{notifications.map((item) => <p key={item}>{item}</p>)}</section></RoleShell>
}
