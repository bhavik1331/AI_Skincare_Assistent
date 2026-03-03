import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { analyzeSkin } from '../api/skinAnalysis'
import { useAuth } from '../context/AuthContext'

export default function ImageUpload() {
  const { getHeaders } = useAuth()
  const [preview, setPreview] = useState(null)
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef(null)
  const navigate = useNavigate()

  const handleFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    if (!f.type.startsWith('image/')) {
      setError('Please select an image file (JPEG, PNG).')
      return
    }
    setError('')
    setFile(f)
    const reader = new FileReader()
    reader.onload = () => setPreview(reader.result)
    reader.readAsDataURL(f)
  }

  const handleAnalyze = async () => {
    if (!file || !preview) {
      setError('Please upload or capture a selfie first.')
      return
    }
    const questionnaireRaw = sessionStorage.getItem('questionnaire')
    const questionnaire = questionnaireRaw ? JSON.parse(questionnaireRaw) : { skinConcerns: [] }

    setLoading(true)
    setError('')
    try {
      const result = await analyzeSkin(preview, questionnaire, getHeaders())
      sessionStorage.setItem('skinResult', JSON.stringify(result))
      if (result.id) {
        navigate(`/results/${result.id}`)
      } else {
        navigate('/results')
      }
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dermatology-white">
      <div className="max-w-xl mx-auto px-6 py-8 md:py-12">
        <Link
          to="/questionnaire"
          className="inline-flex items-center gap-2 text-dermatology-navy/70 hover:text-dermatology-navy mb-8"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>

        <div className="mb-8">
          <div className="flex justify-between text-sm text-dermatology-navy/70 mb-2">
            <span>Step 2 of 3</span>
          </div>
          <div className="h-2 bg-dermatology-cream rounded-full overflow-hidden">
            <div className="h-full w-2/3 bg-dermatology-pastelBlue rounded-full transition-all" />
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-dermatology-navy mb-2">
          Your selfie
        </h2>
        <p className="text-dermatology-navy/70 mb-8">
          Upload or capture a clear selfie for a better analysis.
        </p>

        <div className="mb-8">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="user"
            onChange={handleFile}
            className="hidden"
          />
          {preview ? (
            <div className="relative rounded-2xl overflow-hidden bg-dermatology-cream aspect-[3/4] max-h-[400px] mx-auto">
              <img
                src={preview}
                alt="Selfie preview"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/90 text-dermatology-navy text-sm font-medium shadow"
              >
                Change photo
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full rounded-2xl border-2 border-dashed border-dermatology-pastelBlue bg-dermatology-pastelBlue/10 aspect-[3/4] max-h-[400px] flex flex-col items-center justify-center gap-3 text-dermatology-navy hover:bg-dermatology-pastelBlue/20 transition-colors"
            >
              <svg className="w-16 h-16 text-dermatology-pastelBlue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="font-medium">Upload or take a photo</span>
            </button>
          )}
        </div>

        {error && (
          <p className="text-red-600 text-sm mb-4">{error}</p>
        )}

        <button
          onClick={handleAnalyze}
          disabled={loading || !preview}
          className="w-full py-4 rounded-full bg-dermatology-navy text-white font-medium text-lg hover:bg-dermatology-navy/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Analyzing your skin…
            </>
          ) : (
            'Analyze My Skin'
          )}
        </button>
      </div>
    </div>
  )
}
