/**
 * Seed an admin user. Run: node scripts/seedAdmin.js
 * Set ADMIN_EMAIL and ADMIN_PASSWORD in .env
 */
import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import { User } from '../models/User.js'
import { SkincareRule } from '../models/SkincareRule.js'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-skincare'
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123'

const DEFAULT_RULES = [
  { key: 'acne', type: 'ingredient_map', value: ['Salicylic Acid', 'Niacinamide', 'Benzoyl Peroxide'] },
  { key: 'oily', type: 'ingredient_map', value: ['Niacinamide', 'Salicylic Acid', 'Clay'] },
  { key: 'dry', type: 'ingredient_map', value: ['Hyaluronic Acid', 'Ceramides', 'Glycerin'] },
  { key: 'dark circles', type: 'ingredient_map', value: ['Caffeine', 'Vitamin K', 'Retinol'] },
  { key: 'pigmentation', type: 'ingredient_map', value: ['Vitamin C', 'Niacinamide', 'Alpha Arbutin', 'Retinol'] },
  { key: 'sensitive', type: 'ingredient_map', value: ['Centella Asiatica', 'Niacinamide', 'Aloe Vera', 'Ceramides'] },
]

async function seed() {
  await mongoose.connect(MONGODB_URI)
  const existing = await User.findOne({ email: ADMIN_EMAIL })
  if (existing) {
    existing.role = 'admin'
    await existing.save()
    console.log('Updated existing user to admin:', ADMIN_EMAIL)
  } else {
    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10)
    await User.create({ email: ADMIN_EMAIL, password: hashed, role: 'admin' })
    console.log('Created admin user:', ADMIN_EMAIL)
  }
  for (const r of DEFAULT_RULES) {
    await SkincareRule.updateOne({ key: r.key }, { $set: r }, { upsert: true })
  }
  console.log('Seeded default skincare rules')
  await mongoose.disconnect()
}

seed().catch((e) => {
  console.error(e)
  process.exit(1)
})
