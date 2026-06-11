import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

export const userRole = pgEnum('user_role', ['donor', 'patient', 'hospital', 'admin'])
export const urgencyLevel = pgEnum('urgency_level', ['normal', 'urgent', 'critical'])
export const verificationStatus = pgEnum('verification_status', ['pending', 'approved', 'rejected'])
export const requestStatus = pgEnum('request_status', ['open', 'matching', 'fulfilled', 'cancelled'])

export const users = pgTable('users', {
  id: serial().primaryKey(),
  role: userRole('role').notNull(),
  name: text().notNull(),
  email: text().notNull().unique(),
  phone: text('phone').notNull(),
  passwordHash: text('password_hash').notNull(),
  location: text('location'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const donorProfiles = pgTable('donor_profiles', {
  id: serial().primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  age: integer('age'),
  gender: text('gender'),
  bloodGroup: text('blood_group').notNull(),
  weight: integer('weight'),
  lastDonationDate: timestamp('last_donation_date'),
  emergencyAvailable: boolean('emergency_available').default(false).notNull(),
  verificationStatus: verificationStatus('verification_status').default('pending').notNull(),
  points: integer('points').default(0).notNull(),
})

export const hospitals = pgTable('hospitals', {
  id: serial().primaryKey(),
  userId: integer('user_id').notNull().references(() => users.id),
  displayName: text('display_name').notNull(),
  city: text('city').notNull(),
  verificationStatus: verificationStatus('verification_status').default('pending').notNull(),
  emergencyDeskOnline: boolean('emergency_desk_online').default(false).notNull(),
})

export const bloodRequests = pgTable('blood_requests', {
  id: serial().primaryKey(),
  patientId: integer('patient_id').references(() => users.id),
  hospitalId: integer('hospital_id').references(() => hospitals.id),
  bloodGroup: text('blood_group').notNull(),
  unitsNeeded: integer('units_needed').notNull(),
  location: text('location').notNull(),
  urgency: urgencyLevel('urgency').default('normal').notNull(),
  status: requestStatus('status').default('open').notNull(),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const donations = pgTable('donations', {
  id: serial().primaryKey(),
  donorId: integer('donor_id').notNull().references(() => donorProfiles.id),
  requestId: integer('request_id').references(() => bloodRequests.id),
  pointsAwarded: integer('points_awarded').default(100).notNull(),
  verifiedAt: timestamp('verified_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const notifications = pgTable('notifications', {
  id: serial().primaryKey(),
  userId: integer('user_id').references(() => users.id),
  channel: text('channel').notNull(),
  title: text('title').notNull(),
  body: text('body').notNull(),
  metadata: jsonb('metadata'),
  readAt: timestamp('read_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})
