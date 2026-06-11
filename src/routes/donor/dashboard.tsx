import { createFileRoute } from '@tanstack/react-router'
import { Award, CalendarCheck, HeartPulse } from 'lucide-react'
import { MetricCard, RoleShell, CTA } from '../../components/BloodLinkLayout'
import { badgeLevels, dashboardMetrics, donorNav, emergencyRequests } from '../../lib/bloodlink-data'

export const Route = createFileRoute('/donor/dashboard')({ component: DonorDashboard })

function DonorDashboard() {
  return (
    <RoleShell title="Donor Dashboard" eyebrow="Donor Module" nav={donorNav}>
      <section className="dashboard-grid">
        {dashboardMetrics.map(([label, value, detail]) => <MetricCard key={label} label={label} value={value} detail={detail} />)}
      </section>
      <section className="two-column">
        <article className="panel">
          <h2>Reward progress</h2>
          <div className="progress-wrap"><span style={{ width: '58%' }} /></div>
          <p>700 current points. Next badge requirement: Platinum Donor Badge at 800 points.</p>
          <div className="badge-row">
            {badgeLevels.map(([label, points]) => <span key={label} className={Number(points) <= 700 ? 'badge unlocked' : 'badge'}>{label}</span>)}
          </div>
        </article>
        <article className="panel alert-list">
          <h2>Nearby emergency requests</h2>
          {emergencyRequests.slice(0, 2).map((request) => (
            <div key={request.city}>
              <HeartPulse size={18} />
              <span>{request.bloodGroup} · {request.city} · {request.urgency}</span>
            </div>
          ))}
          <CTA to="/donor/emergency-requests">Review matches</CTA>
        </article>
      </section>
      <section className="dashboard-grid">
        <article className="panel"><CalendarCheck size={26} /><h2>Donation Tracking System</h2><p>Total donations, last donation, and next eligible date are visible from the donor workspace.</p></article>
        <article className="panel"><Award size={26} /><h2>Badge unlock animations</h2><p>Achievement cards use pulse states when rewards are unlocked after approved donations.</p></article>
      </section>
    </RoleShell>
  )
}
