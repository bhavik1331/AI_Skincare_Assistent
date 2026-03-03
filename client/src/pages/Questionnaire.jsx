import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const CONCERNS = [
  'Acne',
  'Oily Skin',
  'Dry Skin',
  'Dark Circles',
  'Pigmentation',
  'Sensitive Skin',
]

export default function Questionnaire() {
  const [selected, setSelected] = useState([])
  const navigate = useNavigate()

  const toggle = (concern) => {
    setSelected((prev) =>
      prev.includes(concern) ? prev.filter((c) => c !== concern) : [...prev, concern]
    )
  }

  const handleNext = () => {
    const data = { skinConcerns: selected }
    sessionStorage.setItem('questionnaire', JSON.stringify(data))
    navigate('/upload')
  }

  return (
    <div className="min-h-screen bg-dermatology-white">
      <div className="max-w-xl mx-auto px-6 py-8 md:py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-dermatology-navy/70 hover:text-dermatology-navy mb-8"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>

        <div className="mb-8">
          <div className="flex justify-between text-sm text-dermatology-navy/70 mb-2">
            <span>Step 1 of 3</span>
          </div>
          <div className="h-2 bg-dermatology-cream rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-dermatology-pastelBlue rounded-full transition-all" />
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-dermatology-navy mb-2">
          Skin concerns
        </h2>
        <p className="text-dermatology-navy/70 mb-8">
          Do you have any skin concerns? Select all that apply.
        </p>

        <div className="space-y-3 mb-10">
          {CONCERNS.map((concern) => (
            <label
              key={concern}
              className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                selected.includes(concern)
                  ? 'border-dermatology-pastelBlue bg-dermatology-pastelBlue/20'
                  : 'border-dermatology-cream bg-dermatology-cream/50 hover:border-dermatology-pastelBlue/50'
              }`}
            >
              <input
                type="checkbox"
                checked={selected.includes(concern)}
                onChange={() => toggle(concern)}
                className="w-5 h-5 rounded border-dermatology-navy text-dermatology-navy focus:ring-dermatology-pastelBlue"
              />
              <span className="font-medium text-dermatology-navy">{concern}</span>
            </label>
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full py-4 rounded-full bg-dermatology-navy text-white font-medium text-lg hover:bg-dermatology-navy/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  )
}
