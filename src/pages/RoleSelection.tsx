
import { Link } from 'react-router-dom'

const roles = [
  {
    title: 'Food Donor',
    subtitle: 'Share what you have.',
    description:
      'List surplus food from your restaurant, bakery, grocery store, or business and help reduce unnecessary food waste.',
    icon: '🥗',
    path: '/register?role=donor',
  },
  {
    title: 'Recipient Organization',
    subtitle: 'Access food for your community.',
    description:
      'Discover available food donations, reserve what your organization needs, and help support people in your community.',
    icon: '🏡',
    path: '/register?role=recipient',
  },
  {
    title: 'Volunteer',
    subtitle: 'Make a difference through action.',
    description:
      'Help connect donors with recipient organizations by collecting and delivering surplus food.',
    icon: '🤝',
    path: '/register?role=volunteer',
  },
]

function RoleSelection() {
  return (
    <main className="min-h-screen bg-cream">

      {/* Navigation */}
      <header className="border-b border-brand-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-8 sm:py-4">

          <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-xl sm:h-10 sm:w-10 sm:text-2xl">
              🌱
            </span>

            <span className="whitespace-nowrap text-base font-bold tracking-tight text-brand-900 sm:text-xl">
              CivicFoodRescue
            </span>
          </Link>

          <nav className="flex shrink-0 items-center gap-3 sm:gap-7">
            <Link
              to="/"
              className="text-sm font-medium text-muted transition hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-brand-600"
            >
              Home
            </Link>

            <Link
              to="/login"
              className="rounded-lg border border-brand-200 px-3 py-2 text-xs font-semibold text-brand-800 transition hover:border-brand-400 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm"
            >
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <section className="px-4 py-12 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">

          {/* Heading */}
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-16">
            <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-2 text-[11px] font-bold tracking-widest text-brand-700 sm:px-4 sm:text-xs">
              JOIN OUR COMMUNITY
            </span>

            <h1 className="mt-5 text-3xl leading-tight font-bold tracking-tight text-brand-900 sm:mt-6 sm:text-4xl lg:text-5xl">
              Every Contribution
              <span className="block text-brand-600">
                Makes a Difference.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
              Whether you share surplus food, support your community,
              or volunteer your time, there is a place for you at
              CivicFoodRescue.
            </p>

            <p className="mt-4 text-sm font-semibold text-brand-800">
              Choose how you'd like to get involved.
            </p>
          </div>

          {/* Role cards */}
          <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-3">

            {roles.map((role) => (
              <article
                key={role.path}
                className="group flex min-w-0 flex-col rounded-2xl border border-brand-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-3xl transition group-hover:bg-brand-100">
                    {role.icon}
                  </span>

                  <span className="text-xs font-semibold tracking-wider text-brand-300">
                    GET INVOLVED
                  </span>
                </div>

                <h2 className="mt-6 text-xl font-bold text-brand-900 sm:mt-7">
                  {role.title}
                </h2>

                <p className="mt-2 text-sm font-semibold text-brand-600">
                  {role.subtitle}
                </p>

                <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                  {role.description}
                </p>

                <Link
                  to={role.path}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-3.5 text-sm font-semibold text-white! shadow-sm transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                >
                  Continue
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}

          </div>

          {/* Sign-in reminder */}
          <div className="mt-10 text-center sm:mt-12">
            <p className="text-sm leading-6 text-muted">
              Already part of our community?{' '}
              <Link
                to="/login"
                className="font-bold text-brand-700 transition hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-brand-600"
              >
                Sign in to your account
              </Link>
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-brand-100 bg-white px-4 py-7 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

          <p className="text-sm font-semibold text-brand-800">
            🌱 CivicFoodRescue
          </p>

          <p className="text-xs leading-5 text-muted">
            Reducing food waste. Strengthening communities.
          </p>

          <Link
            to="/"
            className="text-sm font-medium text-brand-700 transition hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-brand-600"
          >
            Back to Home
          </Link>

        </div>
      </footer>

    </main>
  )
}

export default RoleSelection
