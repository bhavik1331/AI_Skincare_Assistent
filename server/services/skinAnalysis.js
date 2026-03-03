/**
 * Rule-based skin type and issues from questionnaire + optional vision attributes.
 */

export function deriveSkinType(questionnaire, visionAttributes = {}) {
  const concerns = questionnaire?.skinConcerns || []

  if (concerns.includes('Oily Skin')) return 'Oily'
  if (concerns.includes('Dry Skin')) return 'Dry'
  if (concerns.includes('Sensitive Skin')) return 'Sensitive'
  if (concerns.includes('Oily Skin') && concerns.includes('Dry Skin')) return 'Combination'
  if (visionAttributes.skinShine === 'high') return 'Oily'

  if (concerns.length === 0) return 'Normal'
  return 'Combination'
}

export function deriveSkinConcerns(questionnaire, visionAttributes = {}) {
  const selected = new Set(questionnaire?.skinConcerns || [])

  const concerns = []
  if (selected.has('Acne')) concerns.push('Acne')
  if (selected.has('Oily Skin')) concerns.push('Oily Skin')
  if (selected.has('Dry Skin')) concerns.push('Dry Skin')
  if (selected.has('Dark Circles')) concerns.push('Dark Circles')
  if (selected.has('Pigmentation')) concerns.push('Pigmentation')
  if (selected.has('Sensitive Skin')) concerns.push('Sensitive Skin')

  return concerns.length ? concerns : ['General maintenance']
}
