import express from 'express'

export const app = express()

app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'bloodlink-api' })
})

app.post('/realtime/match-preview', (req, res) => {
  res.json({
    status: 'queued',
    architecture: ['WebSockets', 'Firebase', 'Supabase', 'Socket.IO', 'Firebase Cloud Messaging'],
    request: req.body,
  })
})
