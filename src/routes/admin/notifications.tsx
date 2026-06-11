import { createFileRoute } from '@tanstack/react-router'
import { RoleShell } from '../../components/BloodLinkLayout'
import { adminNav, notifications } from '../../lib/bloodlink-data'
export const Route = createFileRoute('/admin/notifications')({ component: Page })
function Page() { return <RoleShell title="Manage Notifications" eyebrow="Admin Panel" nav={adminNav}><section className="panel notification-list">{notifications.map((item) => <p key={item}>{item}</p>)}</section></RoleShell> }
