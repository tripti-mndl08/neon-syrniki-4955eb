import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Activity,
  Ambulance,
  BellRing,
  CircleDot,
  Droplet,
  Filter,
  Navigation,
  Radar,
} from 'lucide-react'
import {
  Footer,
  PublicNav,
  RequestCard,
  SectionHeader,
} from '../components/BloodLinkLayout'
import {
  donorSearchResults,
  emergencyRequests,
  howItWorks,
  impactStats,
  stories,
  trust,
  bloodGroups,
} from '../lib/bloodlink-data'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <>
      <PublicNav />
      <main className="public-page">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Connecting Blood. Saving Lives.</p>
            <h1>One Drop Can Save a Life</h1>
            <p>
              Find nearby blood donors instantly and help save lives during
              critical emergencies.
            </p>
            <div className="hero-actions">
              <Link to="/patient/request" className="primary-button">
                Find a Donor
              </Link>
              <Link to="/auth/signup" className="secondary-button">
                Become a Donor
              </Link>
            </div>
          </div>
          <div className="hero-visual" aria-label="Emergency blood matching visual">
            <div className="heartbeat-line" />
            <div className="drop-orbit">
              <Droplet size={88} fill="currentColor" />
            </div>
            <div className="dispatch-card">
              <Ambulance size={22} />
              <span>Emergency match dispatched</span>
            </div>
            <div className="pulse-node node-a" />
            <div className="pulse-node node-b" />
            <div className="pulse-node node-c" />
          </div>
        </section>

        <section className="trust-grid" aria-label="Trust indicators">
          {trust.map(([label, Icon]) => (
            <article key={label}>
              <Icon size={22} />
              <span>{label}</span>
            </article>
          ))}
        </section>

        <section id="how" className="section">
          <SectionHeader
            eyebrow="How BloodLink Works"
            title="From request to verified match in four steps"
          />
          <div className="steps-grid">
            {howItWorks.map(([label, Icon], index) => (
              <article key={label} className="step-card">
                <span>Step {index + 1}</span>
                <Icon size={30} />
                <h3>{label}</h3>
              </article>
            ))}
          </div>
        </section>

        <section id="requests" className="section split-section">
          <div>
            <SectionHeader
              eyebrow="Live Emergency Requests"
              title="Priority-aware request board"
              copy="Critical requests are highlighted for faster donor and hospital response."
            />
            <div className="request-list">
              {emergencyRequests.map((request) => (
                <RequestCard request={request} key={`${request.bloodGroup}-${request.city}`} />
              ))}
            </div>
          </div>
          <div className="alert-panel">
            <BellRing size={28} />
            <h3>Real-time notifications</h3>
            <p>Emergency alerts are ready for push, email, and SMS delivery.</p>
            <ul>
              <li>Emergency O+ request near your location</li>
              <li>Hospital request matched</li>
              <li>Instant donor availability updates</li>
            </ul>
          </div>
        </section>

        <section className="section">
          <SectionHeader
            eyebrow="Live Donor Search"
            title="Search eligible donors by blood group, radius, and availability"
          />
          <div className="filter-bar">
            <Filter size={18} />
            {['Blood Group', 'Location', 'Distance Radius', 'Availability', 'Emergency Available'].map(
              (filter) => (
                <button key={filter}>{filter}</button>
              ),
            )}
          </div>
          <div className="donor-result-grid">
            {donorSearchResults.map((donor) => (
              <article className="donor-card" key={donor.bloodGroup}>
                <span className="blood-badge">{donor.bloodGroup}</span>
                <h3>{donor.availability}</h3>
                <p>{donor.location}</p>
                <small>{donor.verification} · {donor.response}</small>
              </article>
            ))}
          </div>
        </section>

        <section id="map" className="section map-section">
          <SectionHeader
            eyebrow="Interactive Donor Map"
            title="OpenStreetMap-ready matching surface"
            copy="The map layer is structured for nearby donor markers, blood group filters, location matching, and radius search."
          />
          <div className="map-mock">
            <div className="map-grid-lines" />
            {bloodGroups.slice(0, 6).map((group, index) => (
              <span className={`map-marker marker-${index}`} key={group}>
                {group}
              </span>
            ))}
            <div className="radius-ring" />
            <div className="map-console">
              <Navigation size={18} />
              <span>12 eligible donors inside selected radius</span>
            </div>
          </div>
        </section>

        <section id="impact" className="section">
          <SectionHeader eyebrow="Impact Statistics" title="Operational outcomes that matter" />
          <div className="impact-grid">
            {impactStats.map(([label, value]) => (
              <article key={label} className="impact-card">
                <strong>{value}</strong>
                <span>{label}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHeader eyebrow="Success Stories" title="Realistic request outcomes" />
          <div className="stories-grid">
            {stories.map((story) => (
              <article className="story-card" key={story.location}>
                <CircleDot size={18} />
                <p>{story.story}</p>
                <strong>{story.outcome}</strong>
                <span>{story.location}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="realtime-band">
          <Radar size={30} />
          <div>
            <h2>Architecture ready for real-time matching</h2>
            <p>
              Designed for WebSockets, Firebase, Supabase, Node.js Socket.IO,
              Firebase Cloud Messaging, live request tracking, and instant
              donor availability updates.
            </p>
          </div>
          <Activity size={30} />
        </section>
      </main>
      <Footer />
    </>
  )
}
