import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { OAuth2Client } from 'google-auth-library'
import { User } from '../models/User.js'
import { connectDb } from '../db.js'
import { authRequired } from '../middleware/auth.js'

const router = Router()
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production'
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID

const googleClient = GOOGLE_CLIENT_ID ? new OAuth2Client(GOOGLE_CLIENT_ID) : null

router.post('/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body || {}
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' })
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' })

    await connectDb()
    const existing = await User.findOne({ email })
    if (existing) return res.status(400).json({ message: 'Email already registered' })

    const hashed = await bcrypt.hash(password, 10)
    const user = await User.create({ email, password: hashed, name: name || '' })
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } })
  } catch (err) {
    res.status(500).json({ message: err.message || 'Signup failed' })
  }
})

router.post('/google', async (req, res) => {
  try {
    const { id_token: idToken } = req.body || {}
    if (!idToken) return res.status(400).json({ message: 'Google id_token required' })
    if (!googleClient) return res.status(503).json({ message: 'Google Sign-In not configured' })

    const ticket = await googleClient.verifyIdToken({ idToken, audience: GOOGLE_CLIENT_ID })
    const payload = ticket.getPayload()
    const { sub: googleId, email, name: googleName } = payload
    if (!email) return res.status(400).json({ message: 'Google email not found' })

    await connectDb()
    let user = await User.findOne({ googleId })
    if (!user) user = await User.findOne({ email })
    if (user) {
      if (!user.googleId) {
        user.googleId = googleId
        await user.save()
      }
    } else {
      user = await User.create({ email, googleId, name: googleName || '' })
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } })
  } catch (err) {
    console.error('Google auth error:', err.message)
    res.status(401).json({ message: err.message || 'Google Sign-In failed' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {}
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' })

    await connectDb()
    const user = await User.findOne({ email }).select('+password')
    if (!user) return res.status(401).json({ message: 'Invalid email or password' })
    if (!user.password) return res.status(401).json({ message: 'This account uses Google Sign-In' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ message: 'Invalid email or password' })

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' })
    res.json({ token, user: { id: user._id, email: user.email, name: user.name, role: user.role } })
  } catch (err) {
    res.status(500).json({ message: err.message || 'Login failed' })
  }
})

router.get('/me', authRequired, (req, res) => {
  const u = req.user
  res.json({ user: { id: u._id, email: u.email, name: u.name, role: u.role } })
})

export const authRouter = router
