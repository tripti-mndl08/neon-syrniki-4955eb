import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Bar, Doughnut, Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend } from 'chart.js'
import { RoleShell } from '../../components/BloodLinkLayout'
import { hospitalNav } from '../../lib/bloodlink-data'
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend)
const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
export const Route = createFileRoute('/hospital/analytics')({ component: Page })
function Page() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return <RoleShell title="Request Analytics" eyebrow="Hospital Module" nav={hospitalNav}><section className="chart-grid">{mounted ? <><article className="panel"><h2>Emergency Request Trends</h2><Line data={{ labels, datasets: [{ label: 'Requests', data: [16, 21, 18, 27, 25, 31], borderColor: '#C1121F', tension: .35 }] }} /></article><article className="panel"><h2>Blood Group Distribution</h2><Doughnut data={{ labels: ['O+', 'A+', 'B+', 'AB-'], datasets: [{ data: [42, 26, 19, 13], backgroundColor: ['#C1121F', '#3A86FF', '#2ECC71', '#E63946'] }] }} /></article><article className="panel"><h2>Monthly Donations</h2><Bar data={{ labels, datasets: [{ label: 'Donations', data: [42, 48, 51, 57, 63, 68], backgroundColor: '#3A86FF' }] }} /></article></> : <article className="panel"><h2>Loading analytics</h2><p>Preparing chart surfaces.</p></article>}</section></RoleShell>
}
