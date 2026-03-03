/**
 * Recommendation engine: morning/night routines and ingredients from skin type + concerns.
 * Rules can be overridden from admin-managed DB (SkincareRule).
 */

const DEFAULT_INGREDIENT_MAP = {
  acne: ['Salicylic Acid', 'Niacinamide', 'Benzoyl Peroxide'],
  oily: ['Niacinamide', 'Salicylic Acid', 'Clay'],
  dry: ['Hyaluronic Acid', 'Ceramides', 'Glycerin'],
  'dark circles': ['Caffeine', 'Vitamin K', 'Retinol'],
  pigmentation: ['Vitamin C', 'Niacinamide', 'Alpha Arbutin', 'Retinol'],
  sensitive: ['Centella Asiatica', 'Niacinamide', 'Aloe Vera', 'Ceramides'],
}

export function buildIngredientMap(dbRules = []) {
  const map = { ...DEFAULT_INGREDIENT_MAP }
  for (const r of dbRules) {
    if (r.type === 'ingredient_map' && Array.isArray(r.value)) map[r.key] = r.value
  }
  return map
}

export function getMorningRoutine(skinType, concerns, _rules = {}) {
  const steps = ['Cleanser (gentle, pH-balanced)']

  if (concerns.some((c) => c.toLowerCase().includes('acne'))) {
    steps.push('Treatment: Salicylic acid or benzoyl peroxide (spot or thin layer)')
  }
  steps.push('Toner (optional, alcohol-free)')
  steps.push('Serum (e.g. Vitamin C for pigmentation, Niacinamide for oil/acne)')
  steps.push('Moisturizer (light for oily, richer for dry)')
  steps.push('Sunscreen SPF 30+ (every day)')

  return steps
}

export function getNightRoutine(skinType, concerns, _rules = {}) {
  const steps = ['Cleanser (or double cleanse if wearing makeup/sunscreen)']

  if (concerns.some((c) => c.toLowerCase().includes('acne'))) {
    steps.push('Treatment: Retinol or salicylic acid (as directed)')
  }
  if (concerns.some((c) => c.toLowerCase().includes('pigmentation'))) {
    steps.push('Treatment: Vitamin C or retinol serum')
  }
  if (concerns.some((c) => c.toLowerCase().includes('dark circles'))) {
    steps.push('Eye cream (caffeine or vitamin K)')
  }

  steps.push('Moisturizer or night cream')
  return steps
}

export function getRecommendedIngredients(skinType, concerns, ingredientMap = DEFAULT_INGREDIENT_MAP) {
  const set = new Set()

  set.add('Hyaluronic Acid')
  set.add('Niacinamide')

  const lower = (s) => s.toLowerCase()
  if (concerns.some((c) => lower(c).includes('acne')) && ingredientMap.acne) ingredientMap.acne.forEach((i) => set.add(i))
  if (concerns.some((c) => lower(c).includes('oily')) && ingredientMap.oily) ingredientMap.oily.forEach((i) => set.add(i))
  if (concerns.some((c) => lower(c).includes('dry')) && ingredientMap.dry) ingredientMap.dry.forEach((i) => set.add(i))
  if (concerns.some((c) => lower(c).includes('dark circles')) && ingredientMap['dark circles']) ingredientMap['dark circles'].forEach((i) => set.add(i))
  if (concerns.some((c) => lower(c).includes('pigmentation')) && ingredientMap.pigmentation) ingredientMap.pigmentation.forEach((i) => set.add(i))
  if (concerns.some((c) => lower(c).includes('sensitive')) && ingredientMap.sensitive) ingredientMap.sensitive.forEach((i) => set.add(i))

  return Array.from(set)
}
