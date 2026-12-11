
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed.')
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      if (data.user.role === 'donor') {
        navigate('/donor')
      } else if (data.user.role === 'recipient') {
        navigate('/recipient')
      } else if (data.user.role === 'volunteer') {
        navigate('/volunteer')
      } else if (data.user.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/')
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to the server.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 py-10 sm:px-6">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-xl md:grid-cols-2">

        {/* Welcome panel */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-brand-900 p-8 text-white sm:p-10 md:p-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-700/50 blur-2xl" />
          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-brand-600/30 blur-2xl" />

          <div className="relative">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                🌱
              </span>
              <span className="text-xl font-bold tracking-tight">
                CivicFoodRescue
              </span>
            </Link>

            <div className="mt-12 sm:mt-16">
              <p className="text-sm font-semibold tracking-widest text-green-300">
                RESCUE. SHARE. NOURISH.
              </p>

              <h1 className="mt-4 text-3xl leading-tight font-bold sm:text-4xl">
                Welcome Back!
                <span className="mt-2 block text-green-300">
                  Let's make a difference together.
                </span>
              </h1>

              <p className="mt-5 max-w-md text-sm leading-7 text-green-100 sm:text-base">
                Sign in to connect with food donors, community
                organizations, and volunteers working together
                to reduce food waste.
              </p>
            </div>
          </div>

          <div className="relative mt-12 rounded-2xl border border-white/10 bg-white/10 p-5">
            <p className="text-3xl">🥬 🤝 🚚</p>
            <p className="mt-3 text-sm font-medium text-green-100">
              Good food can make a meaningful difference
              when communities work together.
            </p>
          </div>
        </div>

        {/* Login form */}
        <div className="flex flex-col justify-center p-6 sm:p-10 md:p-12">
          <div className="mb-8">
            <p className="text-sm font-bold tracking-widest text-brand-600">
              YOUR COMMUNITY STARTS HERE
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-900">
              Sign In
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              Enter your account details to access your dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Password
              </label>

              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
              />
            </div>

            {error && (
              <div
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                role="alert"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-brand-700 px-5 py-3.5 font-semibold text-white! shadow-sm transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing In...' : 'Sign In to Your Account'}
            </button>
          </form>

          <div className="my-7 border-t border-brand-100" />

          <p className="text-center text-sm text-muted">
            Don't have an account?{' '}
            <Link
              to="/roles"
              className="font-semibold text-brand-700 transition hover:text-brand-900"
            >
              Join Our Community
            </Link>
          </p>

          <Link
            to="/"
            className="mt-6 text-center text-sm font-medium text-muted transition hover:text-brand-700"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}

export default Login
