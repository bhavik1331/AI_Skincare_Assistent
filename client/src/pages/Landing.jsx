import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Landing() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-b from-dermatology-cream via-dermatology-white to-dermatology-pastelBlue/20 flex flex-col items-center justify-center px-6">
      <div className="absolute top-6 right-6 flex items-center gap-3">
        {user ? (
          <>
            <Link to="/dashboard" className="text-dermatology-navy font-medium hover:underline">
              My dashboard
            </Link>
            {user.role === 'admin' && (
              <Link to="/admin/rules" className="text-dermatology-navy/80 text-sm hover:underline">
                Admin
              </Link>
            )}
            <button onClick={logout} className="text-dermatology-navy/70 text-sm hover:underline">
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-dermatology-navy font-medium hover:underline">
              Log in
            </Link>
            <Link to="/signup" className="px-4 py-2 rounded-full bg-dermatology-navy text-white text-sm font-medium hover:bg-dermatology-navy/90">
              Sign up
            </Link>
          </>
        )}
      </div>

      <div className="max-w-lg w-full text-center animate-fade-in">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-dermatology-pastelBlue/40 mb-6">
          <svg className="w-10 h-10 text-dermatology-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-dermatology-navy mb-3">
          AI Skincare Assistant
        </h1>
        <p className="text-dermatology-navy/80 text-lg mb-10">
          Get a personalized skin analysis and routine based on your selfie and skin concerns. Log in to get started.
        </p>
        {user ? (
          <>
            <Link
              to="/questionnaire"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-dermatology-navy text-white font-medium text-lg shadow-lg hover:bg-dermatology-navy/90 transition-all hover:scale-105 active:scale-100"
            >
              Start Skin Analysis
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <p className="mt-4 text-sm text-dermatology-navy/60">
              Signed in as {user.email} — analyses are saved to your account
            </p>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-dermatology-navy text-white font-medium text-lg shadow-lg hover:bg-dermatology-navy/90 transition-all hover:scale-105 active:scale-100"
            >
              Log in to start
            </Link>
            <p className="mt-4 text-sm text-dermatology-navy/60">
              New here? <Link to="/signup" className="font-medium underline">Sign up</Link> for free
            </p>
          </>
        )}
      </div>
    </div>
  )
}
