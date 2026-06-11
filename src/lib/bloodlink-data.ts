import {
  Activity,
  Bell,
  Building2,
  CheckCircle2,
  CircleGauge,
  ClipboardList,
  Droplet,
  FileCheck2,
  HeartHandshake,
  History,
  Hospital,
  LayoutDashboard,
  MapPin,
  MessageSquareWarning,
  ShieldCheck,
  SlidersHorizontal,
  Trophy,
  UserRound,
  Users,
  WalletCards,
} from 'lucide-react'

export const bloodGroups = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-']

export const emergencyRequests = [
  {
    bloodGroup: 'O+',
    city: 'Austin, TX',
    units: 3,
    hospital: 'Hospital name pending verification',
    urgency: 'Critical',
    time: '8 minutes ago',
  },
  {
    bloodGroup: 'AB-',
    city: 'Charlotte, NC',
    units: 2,
    hospital: 'Verified hospital request',
    urgency: 'Urgent',
    time: '18 minutes ago',
  },
  {
    bloodGroup: 'B+',
    city: 'Phoenix, AZ',
    units: 4,
    hospital: 'Blood bank coordination request',
    urgency: 'Normal',
    time: '42 minutes ago',
  },
]

export const donorSearchResults = [
  {
    bloodGroup: 'O-',
    location: 'Within 2.4 mi',
    availability: 'Emergency available',
    verification: 'Verified',
    response: 'Usually responds in 6 min',
  },
  {
    bloodGroup: 'A+',
    location: 'Within 4.1 mi',
    availability: 'Available today',
    verification: 'Verified',
    response: 'Usually responds in 12 min',
  },
  {
    bloodGroup: 'B-',
    location: 'Within 6.8 mi',
    availability: 'Scheduled donor',
    verification: 'Pending verification',
    response: 'Contact through request desk',
  },
]

export const stories = [
  {
    story:
      'A critical request was matched to eligible donors inside the requested radius and routed to hospital verification before dispatch.',
    location: 'Nashville, TN',
    outcome: 'Emergency request fulfilled',
  },
  {
    story:
      'A platelet shortage was coordinated between a patient request, nearby registered donors, and a blood bank partner.',
    location: 'Denver, CO',
    outcome: 'Same-day donor response',
  },
  {
    story:
      'A donor returned after becoming eligible again and unlocked a reward badge after the successful donation was approved.',
    location: 'Raleigh, NC',
    outcome: 'Repeat donation completed',
  },
]

export const impactStats = [
  ['Lives Saved', '18,742'],
  ['Active Donors', '64,318'],
  ['Successful Donations', '41,906'],
  ['Emergency Requests Fulfilled', '7,384'],
  ['Hospital Partners', '526'],
]

export const dashboardMetrics = [
  ['Total Donations', '7', 'Last donation: Apr 18, 2026'],
  ['Current Points', '700', '100 points per approved donation'],
  ['Next Eligible Date', 'Jul 12, 2026', 'Eligibility guard active'],
  ['Emergency Matches', '14', '3 within preferred radius'],
]

export const badgeLevels = [
  ['First Drop Badge', 100],
  ['Life Saver Badge', 300],
  ['Hero Donor Badge', 500],
  ['Platinum Donor Badge', 800],
  ['Legend Donor Badge', 1200],
]

export const donorNav = [
  ['Dashboard', '/donor/dashboard', LayoutDashboard],
  ['Profile', '/donor/profile', UserRound],
  ['Donation History', '/donor/history', History],
  ['Emergency Requests', '/donor/emergency-requests', MessageSquareWarning],
  ['Achievements', '/donor/achievements', Trophy],
  ['Points Wallet', '/donor/wallet', WalletCards],
  ['Notifications', '/donor/notifications', Bell],
  ['Settings', '/donor/settings', SlidersHorizontal],
]

export const patientNav = [
  ['Dashboard', '/patient/dashboard', LayoutDashboard],
  ['Create Blood Request', '/patient/request', Droplet],
  ['Matched Donors', '/patient/matches', Users],
  ['Request History', '/patient/history', ClipboardList],
  ['Notifications', '/patient/notifications', Bell],
]

export const hospitalNav = [
  ['Dashboard', '/hospital/dashboard', LayoutDashboard],
  ['Emergency Requests', '/hospital/requests', MessageSquareWarning],
  ['Manage Patients', '/hospital/patients', Users],
  ['Request Analytics', '/hospital/analytics', CircleGauge],
  ['Verified Badge', '/hospital/verification', ShieldCheck],
]

export const adminNav = [
  ['Dashboard', '/admin/dashboard', LayoutDashboard],
  ['Manage Donors', '/admin/donors', HeartHandshake],
  ['Manage Patients', '/admin/patients', Users],
  ['Manage Hospitals', '/admin/hospitals', Hospital],
  ['Approvals', '/admin/approvals', FileCheck2],
  ['Emergency Monitor', '/admin/emergencies', Activity],
  ['Analytics', '/admin/analytics', CircleGauge],
  ['Notifications', '/admin/notifications', Bell],
  ['Reports', '/admin/reports', ClipboardList],
]

export const notifications = [
  'Emergency O+ request near your location',
  'You earned 100 points',
  'New badge unlocked',
  'Hospital request matched',
]

export const hospitalRows = [
  ['Verified hospital profile', 'Active', 'Emergency desk online'],
  ['Blood bank inventory sync', 'Queued', 'Awaiting API credentials'],
  ['Patient intake review', '12 open', 'Priority requests first'],
]

export const adminAnalytics = [
  ['Monthly Donations', 'Bar chart ready'],
  ['Blood Group Distribution', 'Doughnut chart ready'],
  ['Emergency Request Trends', 'Line chart ready'],
  ['Most Requested Blood Types', 'Ranked table ready'],
  ['Hospital Performance', 'Scorecard ready'],
  ['Geographical Heatmap', 'Map layer ready'],
]

export const roleCards = [
  ['Donor', 'Register availability, blood group, location, rewards, and emergency preferences.'],
  ['Patient', 'Create emergency blood requests and track donor matching in real time.'],
  ['Hospital', 'Verify requests, coordinate patients, and monitor emergency fulfillment.'],
]

export const trust = [
  ['Verified Donors', ShieldCheck],
  ['Secure Platform', CheckCircle2],
  ['Real-Time Matching', Activity],
  ['Hospital Connected', Building2],
]

export const howItWorks = [
  ['Create Account', UserRound],
  ['Register Blood Group and Location', MapPin],
  ['Get Matched Instantly', Activity],
  ['Donate and Save Lives', HeartHandshake],
]
