import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const SKIN_TYPE_ICON = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
)
const CONCERNS_ICON = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
  </svg>
)
const MORNING_ICON = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
)
const NIGHT_ICON = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
)
const INGREDIENT_ICON = (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
  </svg>
)

export default function Results() {
  const [data, setData] = useState(null)

  useEffect(() => {
    const raw = sessionStorage.getItem('skinResult')
    if (raw) setData(JSON.parse(raw))
  }, [])

  if (!data) {
    return (
      <div className="min-h-screen bg-dermatology-white flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-dermatology-navy/70 mb-4">No results found.</p>
          <Link to="/" className="text-dermatology-navy font-medium underline">
            Start over
          </Link>
        </div>
      </div>
    )
  }

  const { skinType, skinConcerns, morningRoutine, nightRoutine, recommendedIngredients } = data

  return (
    <div className="min-h-screen bg-dermatology-cream/50 pb-16">
      <div className="max-w-2xl mx-auto px-6 py-8 md:py-12">
        <div className="mb-8">
          <div className="flex justify-between text-sm text-dermatology-navy/70 mb-2">
            <span>Step 3 of 3</span>
          </div>
          <div className="h-2 bg-dermatology-cream rounded-full overflow-hidden">
            <div className="h-full w-full bg-dermatology-pastelBlue rounded-full" />
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-dermatology-navy mb-8">
          Your skin analysis
        </h1>

        <div className="space-y-6">
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-dermatology-cream">
            <div className="flex items-center gap-3 text-dermatology-pastelBlue mb-3">
              {SKIN_TYPE_ICON}
              <h2 className="font-semibold text-dermatology-navy">Skin type</h2>
            </div>
            <p className="text-dermatology-navy font-medium capitalize">{skinType || 'Combination'}</p>
          </section>

          <section className="bg-white rounded-2xl p-6 shadow-sm border border-dermatology-cream">
            <div className="flex items-center gap-3 text-dermatology-softPink mb-3">
              {CONCERNS_ICON}
              <h2 className="font-semibold text-dermatology-navy">Skin concerns</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(skinConcerns || []).map((c) => (
                <span
                  key={c}
                  className="px-3 py-1.5 rounded-full bg-dermatology-softPink/30 text-dermatology-navy text-sm font-medium"
                >
                  {c}
                </span>
              ))}
              {(!skinConcerns || skinConcerns.length === 0) && (
                <span className="text-dermatology-navy/70">None detected</span>
              )}
            </div>
          </section>

          <section className="bg-white rounded-2xl p-6 shadow-sm border border-dermatology-cream">
            <div className="flex items-center gap-3 text-dermatology-mint mb-3">
              {MORNING_ICON}
              <h2 className="font-semibold text-dermatology-navy">Morning routine</h2>
            </div>
            <ol className="list-decimal list-inside space-y-2 text-dermatology-navy">
              {(morningRoutine || []).map((step, i) => (
                <li key={i}>{step}</li>
              ))}
              {(!morningRoutine || morningRoutine.length === 0) && (
                <li>Cleanser → Toner → Moisturizer → SPF</li>
              )}
            </ol>
          </section>

          <section className="bg-white rounded-2xl p-6 shadow-sm border border-dermatology-cream">
            <div className="flex items-center gap-3 text-dermatology-lavender mb-3">
              {NIGHT_ICON}
              <h2 className="font-semibold text-dermatology-navy">Night routine</h2>
            </div>
            <ol className="list-decimal list-inside space-y-2 text-dermatology-navy">
              {(nightRoutine || []).map((step, i) => (
                <li key={i}>{step}</li>
              ))}
              {(!nightRoutine || nightRoutine.length === 0) && (
                <li>Cleanser → Treatment (if any) → Moisturizer</li>
              )}
            </ol>
          </section>

          <section className="bg-white rounded-2xl p-6 shadow-sm border border-dermatology-cream">
            <div className="flex items-center gap-3 text-dermatology-rose mb-3">
              {INGREDIENT_ICON}
              <h2 className="font-semibold text-dermatology-navy">Recommended ingredients</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(recommendedIngredients || []).map((ing) => (
                <span
                  key={ing}
                  className="px-3 py-1.5 rounded-full bg-dermatology-rose/30 text-dermatology-navy text-sm font-medium"
                >
                  {ing}
                </span>
              ))}
              {(!recommendedIngredients || recommendedIngredients.length === 0) && (
                <span className="text-dermatology-navy/70">Hyaluronic acid, Niacinamide, Vitamin C</span>
              )}
            </div>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-dermatology-navy text-white font-medium hover:bg-dermatology-navy/90 transition-all"
          >
            Start new analysis
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-dermatology-navy text-dermatology-navy font-medium hover:bg-dermatology-navy/5 transition-all"
          >
            My dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
