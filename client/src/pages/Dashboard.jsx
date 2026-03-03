import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getReports, updateReportRating } from '../api/skinAnalysis'

function formatDate(d) {
  return new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function Dashboard() {
  const { user, getHeaders } = useAuth()
  const [reports, setReports] = useState([])
  const [reportsLoading, setReportsLoading] = useState(true)
  const [ratingLoading, setRatingLoading] = useState(null)

  useEffect(() => {
    getReports(getHeaders())
      .then(({ reports: r }) => setReports(r || []))
      .catch(() => setReports([]))
      .finally(() => setReportsLoading(false))
  }, [user])

  const handleRating = async (id, rating) => {
    setRatingLoading(id)
    try {
      const updated = await updateReportRating(id, rating, getHeaders())
      setReports((prev) => prev.map((r) => (r._id === id ? updated : r)))
    } finally {
      setRatingLoading(null)
    }
  }

  return (
    <div className="min-h-screen bg-dermatology-cream/50">
      <header className="bg-white border-b border-dermatology-cream px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-dermatology-navy">My Skin Progress</h1>
        <div className="flex items-center gap-4">
          <Link to="/questionnaire" className="text-sm text-dermatology-navy font-medium hover:underline">
            New analysis
          </Link>
          {user?.role === 'admin' && (
            <Link to="/admin/rules" className="text-sm text-dermatology-navy/80 font-medium hover:underline">
              Admin rules
            </Link>
          )}
          <span className="text-dermatology-navy/70 text-sm">{user?.email}</span>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-dermatology-cream">
            <p className="text-dermatology-navy/70 text-sm">Total reports</p>
            <p className="text-2xl font-bold text-dermatology-navy mt-1">{reports.length}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-dermatology-cream">
            <p className="text-dermatology-navy/70 text-sm">Rated</p>
            <p className="text-2xl font-bold text-dermatology-navy mt-1">
              {reports.filter((r) => r.userRating).length}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-dermatology-cream col-span-2 md:col-span-1">
            <p className="text-dermatology-navy/70 text-sm">Avg rating</p>
            <p className="text-2xl font-bold text-dermatology-navy mt-1">
              {reports.filter((r) => r.userRating).length
                ? (
                    reports
                      .filter((r) => r.userRating)
                      .reduce((a, r) => a + r.userRating, 0) /
                    reports.filter((r) => r.userRating).length
                  ).toFixed(1)
                : '—'}
            </p>
          </div>
        </div>

        <h2 className="text-lg font-semibold text-dermatology-navy mb-4">Past skin reports</h2>

        {reportsLoading ? (
          <p className="text-dermatology-navy/70">Loading…</p>
        ) : reports.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-dermatology-cream">
            <p className="text-dermatology-navy/70 mb-4">No saved reports yet.</p>
            <Link
              to="/questionnaire"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dermatology-navy text-white font-medium text-sm hover:bg-dermatology-navy/90"
            >
              Start skin analysis
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {reports.map((r) => (
              <div
                key={r._id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-dermatology-cream flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
              >
                <div>
                  <p className="font-medium text-dermatology-navy capitalize">{r.skinType || '—'}</p>
                  <p className="text-sm text-dermatology-navy/70 mt-1">{formatDate(r.createdAt)}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {(r.skinConcerns || []).slice(0, 3).map((c) => (
                      <span
                        key={c}
                        className="px-2 py-0.5 rounded-full bg-dermatology-pastelBlue/30 text-dermatology-navy text-xs"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex gap-1" title="Rate your skin">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        disabled={ratingLoading === r._id}
                        onClick={() => handleRating(r._id, star)}
                        className={`text-lg transition-colors ${
                          (r.userRating || 0) >= star ? 'text-amber-400' : 'text-gray-300 hover:text-amber-200'
                        }`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                  <Link
                    to={`/results/${r._id}`}
                    state={{ from: 'dashboard' }}
                    className="text-sm text-dermatology-navy font-medium hover:underline"
                  >
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
