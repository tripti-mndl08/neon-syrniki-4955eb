import { createFileRoute, Link } from '@tanstack/react-router'
import { ShieldCheck } from 'lucide-react'
import { FormField } from '../../components/BloodLinkLayout'

export const Route = createFileRoute('/admin/login')({
  component: AdminLogin,
})

function AdminLogin() {
  return (
    <main className="auth-page admin-auth">
      <section className="auth-panel">
        <p className="eyebrow">Separate Admin Login</p>
        <h1>BloodLink command access</h1>
        <form className="form-card">
          <FormField label="Admin Email / Phone" />
          <FormField label="Password" type="password" />
          <button className="primary-button" type="button">Enter admin panel</button>
          <Link to="/auth/login">Return to user login</Link>
        </form>
      </section>
      <aside className="auth-aside">
        <ShieldCheck size={40} />
        <h2>Verification, analytics, reports, and emergency monitoring</h2>
      </aside>
    </main>
  )
}
