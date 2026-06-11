import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Bar, Doughnut, Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend } from 'chart.js'
import { RoleShell } from '../../components/BloodLinkLayout'
import { adminNav } from '../../lib/bloodlink-data'
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend)
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
export const Route = createFileRoute('/admin/analytics')({ component: Page })
function Page() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return <RoleShell title="Platform Analytics" eyebrow="Admin Panel" nav={adminNav}><section className="chart-grid">{mounted ? <><article className="panel"><h2>Monthly Donations</h2><Bar data={{ labels: months, datasets: [{ label: 'Donations', data: [580, 622, 675, 711, 749, 802], backgroundColor: '#C1121F' }] }} /></article><article className="panel"><h2>Blood Group Distribution</h2><Doughnut data={{ labels: ['O+', 'O-', 'A+', 'B+', 'AB-'], datasets: [{ data: [33, 12, 24, 20, 11], backgroundColor: ['#C1121F', '#E63946', '#3A86FF', '#2ECC71', '#6B7280'] }] }} /></article><article className="panel"><h2>Emergency Request Trends</h2><Line data={{ labels: months, datasets: [{ label: 'Requests', data: [288, 301, 327, 354, 376, 418], borderColor: '#3A86FF', tension: .35 }] }} /></article><article className="panel heatmap"><h2>Geographical Heatmap</h2><span /><span /><span /><span /><span /></article></> : <article className="panel"><h2>Loading analytics</h2><p>Preparing chart surfaces.</p></article>}</section></RoleShell>
}
