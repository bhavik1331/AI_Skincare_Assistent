import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signup, loginWithGoogle } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import GoogleSignInButton from '../components/GoogleSignInButton'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login: setAuth } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setLoading(true)
    try {
      const { token, user } = await signup(email, password, name)
      setAuth(token, user)
      const redirect = sessionStorage.getItem('redirectAfterLogin') || '/dashboard'
      sessionStorage.removeItem('redirectAfterLogin')
      navigate(redirect)
    } catch (err) {
      setError(err.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dermatology-cream flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-dermatology-navy mb-6 text-center">Sign up</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-dermatology-softPink/30 text-red-700 text-sm">{error}</div>
          )}
          <input
            type="text"
            placeholder="Name (optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-dermatology-cream bg-white focus:border-dermatology-pastelBlue focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl border-2 border-dermatology-cream bg-white focus:border-dermatology-pastelBlue focus:outline-none"
          />
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 rounded-xl border-2 border-dermatology-cream bg-white focus:border-dermatology-pastelBlue focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-dermatology-navy text-white font-medium hover:bg-dermatology-navy/90 disabled:opacity-50"
          >
            {loading ? 'Creating account…' : 'Sign up'}
          </button>

          {import.meta.env.VITE_GOOGLE_CLIENT_ID && (
            <>
              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-dermatology-cream" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-dermatology-cream px-3 text-dermatology-navy/60">or</span>
                </div>
              </div>
              <GoogleSignInButton onSuccess={handleGoogleSuccess} disabled={loading} />
            </>
          )}
        </form>
        <p className="mt-6 text-center text-dermatology-navy/70">
          Already have an account?{' '}
          <Link to="/login" className="text-dermatology-navy font-medium underline">
            Log in
          </Link>
        </p>
        <p className="mt-2 text-center">
          <Link to="/" className="text-dermatology-navy/60 text-sm hover:underline">Back home</Link>
        </p>
      </div>
    </div>
  )
}
