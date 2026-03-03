import { Router } from 'express'
import { SkincareRule } from '../models/SkincareRule.js'
import { authRequired, adminRequired } from '../middleware/auth.js'
import { connectDb } from '../db.js'

const router = Router()
router.use(authRequired, adminRequired)

router.get('/rules', async (req, res) => {
  try {
    await connectDb()
    const rules = await SkincareRule.find().sort({ key: 1 }).lean()
    res.json({ rules })
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to fetch rules' })
  }
})

router.put('/rules/:key', async (req, res) => {
  try {
    const { key } = req.params
    const { type, value, label } = req.body || {}
    if (!type || !value) return res.status(400).json({ message: 'type and value required' })

    await connectDb()
    const rule = await SkincareRule.findOneAndUpdate(
      { key },
      { type, value, label, updatedAt: new Date() },
      { upsert: true, new: true }
    )
    res.json(rule)
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to save rule' })
  }
})

router.delete('/rules/:key', async (req, res) => {
  try {
    await connectDb()
    const rule = await SkincareRule.findOneAndDelete({ key: req.params.key })
    if (!rule) return res.status(404).json({ message: 'Rule not found' })
    res.json({ deleted: true })
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to delete rule' })
  }
})

export const adminRouter = router
