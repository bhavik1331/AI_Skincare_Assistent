import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { analyzeSkinRouter } from './routes/analyzeSkin.js'
import { authRouter } from './routes/auth.js'
import { reportsRouter } from './routes/reports.js'
import { adminRouter } from './routes/admin.js'
import { connectDb } from './db.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: true }))
app.use(express.json({ limit: '10mb' }))

app.use('/', analyzeSkinRouter)
app.use('/auth', authRouter)
app.use('/reports', reportsRouter)
app.use('/admin', adminRouter)

app.get('/health', (_, res) => res.json({ ok: true }))

// Connect DB first, then start server
connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('Failed to connect DB:', err.message)
  })