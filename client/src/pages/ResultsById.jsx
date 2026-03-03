import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getReport, updateReportRating } from '../api/skinAnalysis'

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

function ResultsContent({ data, onRating, ratingLoading }) {
  const { skinType, skinConcerns, morningRoutine, nightRoutine, recommendedIngredients, userRating } = data

  return (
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
            <span key={c} className="px-3 py-1.5 rounded-full bg-dermatology-softPink/30 text-dermatology-navy text-sm font-medium">
              {c}
            </span>
          ))}
          {(!skinConcerns || skinConcerns.length === 0) && <span className="text-dermatology-navy/70">None detected</span>}
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 shadow-sm border border-dermatology-cream">
        <div className="flex items-center gap-3 text-dermatology-mint mb-3">
          {MORNING_ICON}
          <h2 className="font-semibold text-dermatology-navy">Morning routine</h2>
        </div>
        <ol className="list-decimal list-inside space-y-2 text-dermatology-navy">
          {(morningRoutine || []).map((step, i) => <li key={i}>{step}</li>)}
          {(!morningRoutine || morningRoutine.length === 0) && <li>Cleanser → Toner → Moisturizer → SPF</li>}
        </ol>
      </section>

      <section className="bg-white rounded-2xl p-6 shadow-sm border border-dermatology-cream">
        <div className="flex items-center gap-3 text-dermatology-lavender mb-3">
          {NIGHT_ICON}
          <h2 className="font-semibold text-dermatology-navy">Night routine</h2>
        </div>
        <ol className="list-decimal list-inside space-y-2 text-dermatology-navy">
          {(nightRoutine || []).map((step, i) => <li key={i}>{step}</li>)}
          {(!nightRoutine || nightRoutine.length === 0) && <li>Cleanser → Treatment (if any) → Moisturizer</li>}
        </ol>
      </section>

      <section className="bg-white rounded-2xl p-6 shadow-sm border border-dermatology-cream">
        <div className="flex items-center gap-3 text-dermatology-rose mb-3">
          {INGREDIENT_ICON}
          <h2 className="font-semibold text-dermatology-navy">Recommended ingredients</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {(recommendedIngredients || []).map((ing) => (
            <span key={ing} className="px-3 py-1.5 rounded-full bg-dermatology-rose/30 text-dermatology-navy text-sm font-medium">
              {ing}
            </span>
          ))}
          {(!recommendedIngredients || recommendedIngredients.length === 0) && (
            <span className="text-dermatology-navy/70">Hyaluronic acid, Niacinamide, Vitamin C</span>
          )}
        </div>
      </section>

      {onRating && (
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-dermatology-cream">
          <h2 className="font-semibold text-dermatology-navy mb-2">Rate this report</h2>
          <div className="flex gap-1" title="1–5 stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                disabled={ratingLoading}
                onClick={() => onRating(star)}
                className={`text-2xl transition-colors ${
                  (userRating || 0) >= star ? 'text-amber-400' : 'text-gray-300 hover:text-amber-200'
                }`}
              >
                ★
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default function ResultsById() {
  const { id } = useParams()
  const { getHeaders } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [ratingLoading, setRatingLoading] = useState(false)

  useEffect(() => {
    getReport(id, getHeaders())
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false))
  }, [id])

  const handleRating = async (rating) => {
    setRatingLoading(true)
    try {
      const updated = await updateReportRating(id, rating, getHeaders())
      setData(updated)
    } finally {
      setRatingLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-dermatology-cream/50 flex items-center justify-center">
        <p className="text-dermatology-navy/70">Loading…</p>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-dermatology-white flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-dermatology-navy/70 mb-4">Report not found.</p>
          <Link to="/dashboard" className="text-dermatology-navy font-medium underline">Dashboard</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dermatology-cream/50 pb-16">
      <div className="max-w-2xl mx-auto px-6 py-8 md:py-12">
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-dermatology-navy/70 hover:text-dermatology-navy mb-8">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to dashboard
        </Link>

        <h1 className="text-2xl md:text-3xl font-bold text-dermatology-navy mb-2">
          Your skin analysis
        </h1>
        <p className="text-sm text-dermatology-navy/70 mb-8">
          {new Date(data.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>

        <ResultsContent data={data} onRating={handleRating} ratingLoading={ratingLoading} />
      </div>
    </div>
  )
}
