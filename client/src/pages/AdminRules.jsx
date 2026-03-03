import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getRules, saveRule, deleteRule } from '../api/admin'

const CONCERN_KEYS = ['acne', 'oily', 'dry', 'dark circles', 'pigmentation', 'sensitive']

export default function AdminRules() {
  const { user, getHeaders } = useAuth()
  const [rules, setRules] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [values, setValues] = useState({})

  useEffect(() => {
    if (user?.role !== 'admin') return
    getRules(getHeaders())
      .then(({ rules: r }) => setRules(r || []))
      .catch(() => setRules([]))
      .finally(() => setLoading(false))
  }, [user])

  const openEdit = (key, value = []) => {
    setEditing(key)
    setValues({ ...values, [key]: Array.isArray(value) ? value.join(', ') : value })
  }

  const save = async (key) => {
    const raw = (values[key] || '').trim()
    const arr = raw ? raw.split(',').map((s) => s.trim()).filter(Boolean) : []
    try {
      await saveRule(key, 'ingredient_map', arr, key, getHeaders())
      setRules((prev) => {
        const i = prev.findIndex((r) => r.key === key)
        const next = [...prev]
        if (i >= 0) next[i] = { ...next[i], value: arr }
        else next.push({ key, type: 'ingredient_map', value: arr })
        return next.sort((a, b) => a.key.localeCompare(b.key))
      })
      setEditing(null)
    } catch (e) {
      alert(e.message)
    }
  }

  const remove = async (key) => {
    if (!confirm('Delete this rule?')) return
    try {
      await deleteRule(key, getHeaders())
      setRules((prev) => prev.filter((r) => r.key !== key))
      setEditing(null)
    } catch (e) {
      alert(e.message)
    }
  }

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-dermatology-cream flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-dermatology-navy/70 mb-4">Admin access required.</p>
          <Link to="/" className="text-dermatology-navy font-medium underline">Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dermatology-cream/50">
      <header className="bg-white border-b border-dermatology-cream px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-dermatology-navy">Manage skincare rules</h1>
        <Link to="/dashboard" className="text-dermatology-navy font-medium hover:underline">Dashboard</Link>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-8">
        <p className="text-dermatology-navy/70 mb-6">
          Edit ingredient recommendations per skin concern. Comma-separated ingredients.
        </p>

        {loading ? (
          <p className="text-dermatology-navy/70">Loading…</p>
        ) : (
          <div className="space-y-4">
            {CONCERN_KEYS.map((concernKey) => {
              const r = rules.find((x) => x.key === concernKey) || { key: concernKey, value: [] }
              const val = Array.isArray(r.value) ? r.value : []
              const isEditing = editing === concernKey

              return (
                <div
                  key={concernKey}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-dermatology-cream"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-dermatology-navy capitalize">{concernKey}</span>
                    {!isEditing ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(concernKey, val)}
                          className="text-sm text-dermatology-navy font-medium hover:underline"
                        >
                          Edit
                        </button>
                        {rules.some((x) => x.key === concernKey) && (
                          <button
                            type="button"
                            onClick={() => remove(concernKey)}
                            className="text-sm text-red-600 font-medium hover:underline"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    ) : null}
                  </div>
                  {isEditing ? (
                    <div className="flex gap-2 mt-2">
                      <input
                        type="text"
                        value={values[concernKey] ?? val.join(', ')}
                        onChange={(e) => setValues({ ...values, [concernKey]: e.target.value })}
                        placeholder="Salicylic Acid, Niacinamide"
                        className="flex-1 px-4 py-2 rounded-xl border border-dermatology-cream focus:border-dermatology-pastelBlue focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => save(concernKey)}
                        className="px-4 py-2 rounded-xl bg-dermatology-navy text-white text-sm font-medium"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(null)}
                        className="px-4 py-2 rounded-xl border border-dermatology-cream text-dermatology-navy text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <p className="text-sm text-dermatology-navy/70">
                      {val.length ? val.join(', ') : '—'}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
