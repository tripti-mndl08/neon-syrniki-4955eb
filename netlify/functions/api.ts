import type { Config } from '@netlify/functions'
import { eq, desc } from 'drizzle-orm'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { db } from '../../db/index.js'
import { bloodRequests, users } from '../../db/schema.js'

const json = (body: unknown, init?: ResponseInit) => Response.json(body, init)

async function register(req: Request) {
  const payload = await req.json()
  const passwordHash = await bcrypt.hash(String(payload.password ?? ''), 10)
  const [created] = await db
    .insert(users)
    .values({
      role: payload.role,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      passwordHash,
      location: payload.location,
    })
    .returning({ id: users.id, role: users.role, email: users.email, name: users.name })

  return json(created, { status: 201 })
}

async function login(req: Request) {
  const payload = await req.json()
  const [user] = await db.select().from(users).where(eq(users.email, payload.email)).limit(1)

  if (!user || !(await bcrypt.compare(String(payload.password ?? ''), user.passwordHash))) {
    return json({ error: 'Invalid credentials' }, { status: 401 })
  }

  const secret = process.env.JWT_SECRET
  if (!secret) {
    return json({ error: 'JWT secret is not configured' }, { status: 500 })
  }

  const token = jwt.sign({ sub: user.id, role: user.role }, secret, { expiresIn: '8h' })
  return json({ token, user: { id: user.id, role: user.role, name: user.name, email: user.email } })
}

async function listRequests() {
  const rows = await db.select().from(bloodRequests).orderBy(desc(bloodRequests.createdAt)).limit(50)
  return json(rows)
}

async function createRequest(req: Request) {
  const payload = await req.json()
  const [created] = await db
    .insert(bloodRequests)
    .values({
      patientId: payload.patientId,
      hospitalId: payload.hospitalId,
      bloodGroup: payload.bloodGroup,
      unitsNeeded: payload.unitsNeeded,
      location: payload.location,
      urgency: payload.urgency,
      notes: payload.notes,
      status: 'matching',
    })
    .returning()
  return json(created, { status: 201 })
}

export default async (req: Request) => {
  const url = new URL(req.url)
  const path = url.pathname.replace(/^\/api/, '')

  if (req.method === 'POST' && path === '/auth/register') return register(req)
  if (req.method === 'POST' && path === '/auth/login') return login(req)
  if (req.method === 'GET' && path === '/requests') return listRequests()
  if (req.method === 'POST' && path === '/requests') return createRequest(req)

  return json({ error: 'Not found' }, { status: 404 })
}

export const config: Config = {
  path: '/api/*',
}
