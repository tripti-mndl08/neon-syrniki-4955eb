import { Link } from '@tanstack/react-router'
import {
  Bell,
  ChevronRight,
  Droplet,
  HeartPulse,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
} from 'lucide-react'
import type { ComponentType, ReactNode } from 'react'

type NavItem = [string, string, ComponentType<{ className?: string }>]

export function BrandMark() {
  return (
    <Link to="/" className="brand-mark" aria-label="BloodLink home">
      <span className="brand-icon">
        <Droplet size={20} fill="currentColor" />
      </span>
      <span>
        <strong>BloodLink</strong>
        <small>Connecting Blood. Saving Lives.</small>
      </span>
    </Link>
  )
}

export function PublicNav() {
  return (
    <header className="public-nav">
      <BrandMark />
      <nav aria-label="Primary navigation">
        <a href="/#how">How it works</a>
        <a href="/#requests">Live requests</a>
        <a href="/#map">Donor map</a>
        <a href="/#impact">Impact</a>
      </nav>
      <div className="nav-actions">
        <Link to="/auth/login" className="ghost-button">
          Login
        </Link>
        <Link to="/auth/signup" className="primary-button">
          Become a Donor
        </Link>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <BrandMark />
        <p>
          Mission-ready blood availability software for donors, patients,
          hospitals, blood banks, and administrators.
        </p>
      </div>
      {[
        ['Emergency Helpline', 'Hospital Partnerships', 'Contact Us'],
        ['Privacy Policy', 'Terms & Conditions', 'About BloodLink'],
        ['LinkedIn', 'X / Twitter', 'Community Updates'],
      ].map((group) => (
        <div className="footer-links" key={group[0]}>
          {group.map((item) => (
            <a href="#" key={item}>
              {item}
            </a>
          ))}
        </div>
      ))}
    </footer>
  )
}

export function RoleShell({
  title,
  eyebrow,
  nav,
  children,
  badge = 'Verified secure session',
}: {
  title: string
  eyebrow: string
  nav: NavItem[]
  children: ReactNode
  badge?: string
}) {
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <BrandMark />
        <nav aria-label={`${eyebrow} navigation`}>
          {nav.map(([label, to, Icon]) => (
            <Link to={to} key={label} className="side-link">
              <Icon className="side-icon" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <button className="logout-button">
          <LogOut size={16} /> Sign out
        </button>
      </aside>
      <section className="workspace">
        <header className="workspace-topbar">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
          </div>
          <div className="topbar-actions">
            <div className="search-pill">
              <Search size={16} />
              <span>Search requests, donors, reports</span>
            </div>
            <button aria-label="Notifications" className="icon-button">
              <Bell size={18} />
            </button>
            <button aria-label="Open menu" className="icon-button mobile-only">
              <Menu size={18} />
            </button>
          </div>
        </header>
        <div className="status-strip">
          <span>
            <ShieldCheck size={16} /> {badge}
          </span>
          <span>
            <HeartPulse size={16} /> Realtime alerts architecture ready
          </span>
          <span>
            FCM, WebSockets, Supabase, Firebase, and Socket.IO integration points
            documented
          </span>
        </div>
        {children}
      </section>
    </main>
  )
}

export function MetricCard({
  label,
  value,
  detail,
}: {
  label: string
  value: string
  detail: string
}) {
  return (
    <article className="metric-card">
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{detail}</span>
    </article>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string
  title: string
  copy?: string
}) {
  return (
    <div className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </div>
  )
}

export function RequestCard({ request }: { request: Record<string, string | number> }) {
  return (
    <article className={`request-card ${String(request.urgency).toLowerCase()}`}>
      <div>
        <span className="blood-badge">{request.bloodGroup}</span>
        <span className="urgency-badge">{request.urgency}</span>
      </div>
      <h3>{request.city}</h3>
      <p>{request.units} units required</p>
      <p>{request.hospital}</p>
      <small>{request.time}</small>
    </article>
  )
}

export function FormField({
  label,
  type = 'text',
  placeholder,
}: {
  label: string
  type?: string
  placeholder?: string
}) {
  return (
    <label className="form-field">
      <span>{label}</span>
      <input type={type} placeholder={placeholder ?? label} />
    </label>
  )
}

export function SelectField({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      <select defaultValue="">
        <option value="" disabled>
          Select {label.toLowerCase()}
        </option>
        {options.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

export function TextAreaField({ label }: { label: string }) {
  return (
    <label className="form-field span-2">
      <span>{label}</span>
      <textarea placeholder={label} rows={4} />
    </label>
  )
}

export function CTA({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="inline-cta">
      {children} <ChevronRight size={16} />
    </Link>
  )
}
