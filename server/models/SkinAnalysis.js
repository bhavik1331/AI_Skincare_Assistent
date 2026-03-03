import mongoose from 'mongoose'

const skinAnalysisSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  questionnaire: { type: mongoose.Schema.Types.Mixed, required: true },
  skinType: String,
  skinConcerns: [String],
  morningRoutine: [String],
  nightRoutine: [String],
  recommendedIngredients: [String],
  visionAttributes: { type: mongoose.Schema.Types.Mixed, default: {} },
  userRating: { type: Number, min: 1, max: 5 }, // for progress tracking
  createdAt: { type: Date, default: Date.now },
})

export const SkinAnalysis = mongoose.model('SkinAnalysis', skinAnalysisSchema)
