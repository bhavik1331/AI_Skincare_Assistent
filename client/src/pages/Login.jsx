import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login, loginWithGoogle } from '../api/auth'
import { useAuth } from '../context/AuthContext'
import GoogleSignInButton from '../components/GoogleSignInButton'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login: setAuth } = useAuth()
  const navigate = useNavigate()

  const handleGoogleSuccess = async (idToken) => {
    setError('')
    setLoading(true)
    try {
      const { token, user } = await loginWithGoogle(idToken)
      setAuth(token, user)
      const redirect = sessionStorage.getItem('redirectAfterLogin') || '/dashboard'
      sessionStorage.removeItem('redirectAfterLogin')
      navigate(redirect)
    } catch (err) {
      setError(err.message || 'Google Sign-In failed')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { token, user } = await login(email, password)
      setAuth(token, user)
      const redirect = sessionStorage.getItem('redirectAfterLogin') || '/dashboard'
      sessionStorage.removeItem('redirectAfterLogin')
      navigate(redirect)
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-dermatology-cream flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-dermatology-navy mb-6 text-center">Log in</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-dermatology-softPink/30 text-red-700 text-sm">{error}</div>
          )}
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
            placeholder="Password"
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
            {loading ? 'Logging in…' : 'Log in'}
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
          Don't have an account?{' '}
          <Link to="/signup" className="text-dermatology-navy font-medium underline">
            Sign up
          </Link>
        </p>
        <p className="mt-2 text-center">
          <Link to="/" className="text-dermatology-navy/60 text-sm hover:underline">Back home</Link>
        </p>
      </div>
    </div>
  )
}
