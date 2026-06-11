import { createFileRoute, Link } from '@tanstack/react-router'
import { Droplet, ShieldCheck } from 'lucide-react'
import { FormField } from '../../components/BloodLinkLayout'
import { roleCards } from '../../lib/bloodlink-data'

export const Route = createFileRoute('/auth/signup')({
  component: Signup,
})

function Signup() {
  return (
    <main className="auth-page">
      <section className="auth-panel wide">
        <div>
          <p className="eyebrow">Create BloodLink account</p>
          <h1>Register for real-time blood support</h1>
          <div className="role-grid">
            {roleCards.map(([role, description]) => (
              <button className="role-card" key={role}>
                <Droplet size={20} />
                <strong>{role}</strong>
                <span>{description}</span>
              </button>
            ))}
          </div>
        </div>
        <form className="form-card">
          <FormField label="Name" />
          <FormField label="Email" type="email" />
          <FormField label="Phone Number" type="tel" />
          <FormField label="Password" type="password" />
          <FormField label="Confirm Password" type="password" />
          <button className="primary-button" type="button">Create account</button>
          <p>
            Already registered? <Link to="/auth/login">Login</Link>
          </p>
        </form>
      </section>
      <aside className="auth-aside">
        <ShieldCheck size={36} />
        <h2>Separate donor, patient, and hospital onboarding</h2>
        <p>JWT-ready authentication with role-based routing and verification workflows.</p>
      </aside>
    </main>
  )
}
