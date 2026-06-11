import { createFileRoute, Link } from '@tanstack/react-router'
import { Chrome, LockKeyhole } from 'lucide-react'
import { FormField } from '../../components/BloodLinkLayout'

export const Route = createFileRoute('/auth/login')({
  component: Login,
})

function Login() {
  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div>
          <p className="eyebrow">Secure login</p>
          <h1>Access your BloodLink workspace</h1>
        </div>
        <form className="form-card">
          <FormField label="Email / Phone" />
          <FormField label="Password" type="password" />
          <div className="form-row">
            <label className="checkbox-row"><input type="checkbox" /> Remember Me</label>
            <a href="#">Forgot Password</a>
          </div>
          <button className="primary-button" type="button">Login</button>
          <button className="secondary-button" type="button">
            <Chrome size={16} /> Continue with Google
          </button>
          <p>
            Need an account? <Link to="/auth/signup">Sign up</Link>
          </p>
        </form>
      </section>
      <aside className="auth-aside">
        <LockKeyhole size={36} />
        <h2>Protected role dashboards</h2>
        <p>Donor, patient, hospital, and admin areas are separated through route metadata and token claims.</p>
      </aside>
    </main>
  )
}
