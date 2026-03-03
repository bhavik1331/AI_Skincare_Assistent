import mongoose from 'mongoose'

const skincareRuleSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true }, // e.g. 'acne', 'oily'
  type: { type: String, enum: ['ingredient_map', 'skin_type_rule'], required: true },
  value: { type: mongoose.Schema.Types.Mixed, required: true }, // array of ingredients, or rule config
  label: { type: String },
  updatedAt: { type: Date, default: Date.now },
})

export const SkincareRule = mongoose.model('SkincareRule', skincareRuleSchema)

