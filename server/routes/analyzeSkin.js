import { Router } from 'express'
import { detectFaceAttributes } from '../services/vision.js'
import { deriveSkinType, deriveSkinConcerns } from '../services/skinAnalysis.js'
import {
  buildIngredientMap,
  getMorningRoutine,
  getNightRoutine,
  getRecommendedIngredients,
} from '../services/recommendations.js'
import { connectDb } from '../db.js'
import { SkinAnalysis } from '../models/SkinAnalysis.js'
import { SkincareRule } from '../models/SkincareRule.js'
import { authRequired } from '../middleware/auth.js'

export const analyzeSkinRouter = Router()

analyzeSkinRouter.post('/analyze-skin', authRequired, async (req, res) => {
  try {
    const { image, questionnaire } = req.body || {}
    if (!image) return res.status(400).json({ message: 'Image is required' })

    const visionAttributes = await detectFaceAttributes(image)
    const skinType = deriveSkinType(questionnaire, visionAttributes)
    const skinConcerns = deriveSkinConcerns(questionnaire, visionAttributes)

    let ingredientMap = buildIngredientMap()
    try {
      await connectDb()
      const rules = await SkincareRule.find({ type: 'ingredient_map' }).lean()
      ingredientMap = buildIngredientMap(rules)
    } catch {}

    const morningRoutine = getMorningRoutine(skinType, skinConcerns)
    const nightRoutine = getNightRoutine(skinType, skinConcerns)
    const recommendedIngredients = getRecommendedIngredients(skinType, skinConcerns, ingredientMap)

    const result = {
      skinType,
      skinConcerns,
      morningRoutine,
      nightRoutine,
      recommendedIngredients,
      visionAttributes,
    }

    try {
      await connectDb()
      const doc = await SkinAnalysis.create({
        userId: req.userId,
        questionnaire: questionnaire || {},
        skinType,
        skinConcerns,
        morningRoutine,
        nightRoutine,
        recommendedIngredients,
        visionAttributes,
      })
      result.id = doc._id.toString()
    } catch (dbErr) {
      console.warn('Save analysis failed:', dbErr.message)
    }

    res.json(result)
  } catch (err) {
    console.error('analyze-skin error:', err)
    res.status(500).json({ message: err.message || 'Analysis failed' })
  }
})
