import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production'

export async function authOptional(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) return next()
  try {
    const { id } = jwt.verify(token, JWT_SECRET)
    req.userId = id
    const u = await User.findById(id).lean()
    if (u) req.user = u
    next()
  } catch { next() }
}

export async function authRequired(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  if (!token) return res.status(401).json({ message: 'Login required' })
  try {
    const { id } = jwt.verify(token, JWT_SECRET)
    req.userId = id
    const u = await User.findById(id).lean()
    if (!u) return res.status(401).json({ message: 'User not found' })
    req.user = u
    next()
  } catch { res.status(401).json({ message: 'Invalid token' }) }
}

export function adminRequired(req, res, next) {
  if (req.user?.role !== 'admin') return res.status(403).json({ message: 'Admin access required' })
  next()
}
