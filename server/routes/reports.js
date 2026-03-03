import { Router } from 'express'
import { SkinAnalysis } from '../models/SkinAnalysis.js'
import { authRequired } from '../middleware/auth.js'
import { connectDb } from '../db.js'

const router = Router()

router.get('/', authRequired, async (req, res) => {
  try {
    await connectDb()
    const reports = await SkinAnalysis.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean()
    res.json({ reports })
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to fetch reports' })
  }
})

router.get('/:id', authRequired, async (req, res) => {
  try {
    await connectDb()
    const report = await SkinAnalysis.findOne({ _id: req.params.id, userId: req.userId }).lean()
    if (!report) return res.status(404).json({ message: 'Report not found' })
    res.json(report)
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to fetch report' })
  }
})

router.patch('/:id/rating', authRequired, async (req, res) => {
  try {
    const rating = req.body?.rating
    if (typeof rating !== 'number' || rating < 1 || rating > 5)
      return res.status(400).json({ message: 'Rating must be 1–5' })

    await connectDb()
    const report = await SkinAnalysis.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { userRating: rating },
      { new: true }
    )
    if (!report) return res.status(404).json({ message: 'Report not found' })
    res.json(report)
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to update rating' })
  }
})

export const reportsRouter = router
