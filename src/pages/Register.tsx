
import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

function Register() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const selectedRole = searchParams.get('role') || ''

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState(selectedRole)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          role,
          password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed.')
      }

      if (!data.token || !data.user) {
        throw new Error(
          'Account created, but automatic sign-in failed. Please sign in manually.'
        )
      }

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      switch (data.user.role) {
        case 'donor':
          navigate('/donor', { replace: true })
          break
        case 'recipient':
          navigate('/recipient', { replace: true })
          break
        case 'volunteer':
          navigate('/volunteer', { replace: true })
          break
        default:
          throw new Error('Invalid user role returned by the server.')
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
    <main className="min-h-screen w-full overflow-x-hidden bg-cream px-3 py-4 sm:px-6 sm:py-10">
      <div className="mx-auto grid w-full min-w-0 max-w-5xl grid-cols-1 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-xl sm:rounded-3xl md:grid-cols-2">

        {/* Welcome panel */}
        <section className="relative flex min-w-0 flex-col justify-between overflow-hidden bg-brand-900 p-5 text-white sm:p-10 md:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-700/50 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-brand-600/30 blur-2xl" />

          <div className="relative min-w-0">
            <Link to="/" className="inline-flex max-w-full items-center gap-2 sm:gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-2xl sm:h-11 sm:w-11 sm:rounded-2xl">
                🌱
              </span>
              <span className="text-lg font-bold tracking-tight sm:text-xl">
                CivicFoodRescue
              </span>
            </Link>

            <div className="mt-6 sm:mt-12 md:mt-14">
              <p className="text-xs font-semibold tracking-widest text-green-300 sm:text-sm">
                RESCUE. SHARE. NOURISH.
              </p>

              <h1 className="mt-3 text-2xl leading-tight font-bold sm:mt-4 sm:text-4xl">
                Be Part of
                <span className="mt-1 block text-green-300 sm:mt-2">
                  Something Meaningful.
                </span>
              </h1>

              <p className="mt-3 max-w-md text-sm leading-6 text-green-100 sm:mt-5 sm:text-base sm:leading-7">
                Join a growing community of food donors, recipient
                organizations, and volunteers working together to
                make better use of surplus food.
              </p>
            </div>
          </div>

          <div className="relative mt-5 rounded-2xl border border-white/10 bg-white/10 p-4 sm:mt-10 sm:p-5">
            <p className="text-2xl sm:text-3xl">🥗 🌱 🤝</p>
            <p className="mt-2 text-sm leading-6 font-medium text-green-100 sm:mt-3">
              Every contribution can help reduce food waste
              and strengthen local communities.
            </p>
          </div>
        </section>

        {/* Registration form */}
        <section className="flex min-w-0 flex-col justify-center p-5 sm:p-10 md:p-12">
          <div className="mb-5 min-w-0 sm:mb-7">
            <p className="text-xs font-bold tracking-widest text-brand-600 sm:text-sm">
              JOIN OUR COMMUNITY
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-brand-900 sm:mt-3 sm:text-3xl">
              Create Your Account
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              Enter your details to get started with CivicFoodRescue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full min-w-0 space-y-4">
            <div className="min-w-0">
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-ink">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="block w-full min-w-0 rounded-xl border border-brand-200 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-sm placeholder:text-gray-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 sm:text-sm"
              />
            </div>

            <div className="min-w-0">
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-ink">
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
                className="block w-full min-w-0 rounded-xl border border-brand-200 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-sm placeholder:text-gray-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 sm:text-sm"
              />
            </div>

            <div className="min-w-0">
              <label htmlFor="role" className="mb-2 block text-sm font-semibold text-ink">
                Select Your Role
              </label>
              <select
                id="role"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="block w-full min-w-0 rounded-xl border border-brand-200 bg-white px-4 py-3 text-base text-ink outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100 sm:text-sm"
              >
                <option value="" disabled>Choose your role</option>
                <option value="donor">Food Donor</option>
                <option value="recipient">Recipient Organization</option>
                <option value="volunteer">Volunteer</option>
              </select>
            </div>

            <div className="min-w-0">
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-ink">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="block w-full min-w-0 rounded-xl border border-brand-200 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-sm placeholder:text-gray-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 sm:text-sm"
              />
              <p className="mt-1.5 text-xs text-muted">
                Use at least 8 characters.
              </p>
            </div>

            <div className="min-w-0">
              <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-ink">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="block w-full min-w-0 rounded-xl border border-brand-200 bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-sm placeholder:text-gray-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 sm:text-sm"
              />
            </div>

            {error && (
              <div
                className="w-full min-w-0 wrap-break-word rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                role="alert"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="block w-full min-w-0 rounded-xl bg-brand-700 px-4 py-3.5 text-center text-sm font-semibold text-white! shadow-sm transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="my-5 border-t border-brand-100 sm:my-6" />

          <p className="text-center text-sm leading-6 text-muted">
            Already have an account?{' '}
            <Link
              to="/login"
              className="inline-block font-semibold text-brand-700 transition hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-brand-600"
            >
              Sign In
            </Link>
          </p>

          <Link
            to="/"
            className="mt-4 block w-full text-center text-sm font-medium text-muted transition hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-600 sm:mt-5"
          >
            ← Back to Home
          </Link>
        </section>
      </div>
    </main>
  )
}

export default Register
