
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { logout, getUser } from '../utils/auth'
import GreenLink from '../components/GreenLink'

type DashboardLayoutProps = {
  title: string
  children: React.ReactNode
}

function DashboardLayout({ title, children }: DashboardLayoutProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const user = getUser()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const role = user?.role || 'donor'

  const navigation = [
    {
      label: 'Overview',
      path: `/${role}`,
      icon: '▦',
    },
    ...(role === 'donor'
      ? [
          {
            label: 'Create Donation',
            path: '/donor/create-donation',
            icon: '+',
          },
        ]
      : []),
  ]

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const renderNavigation = (mobile = false) =>
    navigation.map((item) => {
      const isActive = location.pathname === item.path

      return (
        <Link
          key={item.path}
          to={item.path}
          onClick={() => {
            if (mobile) setMobileMenuOpen(false)
          }}
          className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
            isActive
              ? 'bg-white text-brand-900! shadow-sm'
              : 'text-green-100 hover:bg-white/10 hover:text-white'
          }`}
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-lg text-lg ${
              isActive
                ? 'bg-brand-100 text-brand-800'
                : 'bg-white/10 text-green-100 group-hover:bg-white/20'
            }`}
          >
            {item.icon}
          </span>

          {item.label}

          {isActive && (
            <span className="ml-auto h-2 w-2 rounded-full bg-brand-500" />
          )}
        </Link>
      )
    })

  const renderAccount = () => (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-200 text-lg font-bold text-brand-900">
        {user?.name?.charAt(0).toUpperCase() || 'U'}
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-white">
          {user?.name || 'User'}
        </p>
        <p className="mt-1 text-xs capitalize text-green-200">
          {role} account
        </p>
      </div>
    </div>
  )

  const renderLogoutButton = () => (
    <button
      type="button"
      onClick={handleLogout}
      className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-green-100 transition hover:bg-white/10 hover:text-white"
    >
      <span className="text-lg" aria-hidden="true">
        ↪
      </span>
      Log out
    </button>
  )

  return (
    <div className="min-h-screen bg-cream md:flex">

      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-brand-900 text-white md:sticky md:top-0 md:flex md:h-screen">

        {/* Brand */}
        <div className="border-b border-white/10 px-6 py-7">
          <Link to="/" className="block">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                🌱
              </div>

              <div>
                <p className="text-lg font-bold tracking-tight">
                  CivicFoodRescue
                </p>
                <p className="mt-0.5 text-xs text-green-200">
                  Rescue. Share. Nourish.
                </p>
              </div>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <div className="px-5 py-7">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-green-300">
            Workspace
          </p>

          <nav className="space-y-2">
            {renderNavigation()}
          </nav>
        </div>

        {/* Account section */}
        <div className="mt-auto border-t border-white/10 p-5">
          <p className="mb-3 px-1 text-xs font-bold uppercase tracking-widest text-green-300">
            Account
          </p>

          {renderAccount()}

          <div className="mt-3">
            {renderLogoutButton()}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="min-w-0 flex-1">

        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-brand-100 bg-white px-4 py-4 sm:px-6 md:px-10 md:py-5">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">

            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-muted sm:text-sm">
                CivicFoodRescue / {role}
              </p>

              <h1 className="mt-1 truncate text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
                {title}
              </h1>
            </div>

            <div className="flex shrink-0 items-center gap-3">

              {/* Desktop user avatar */}
              <div
                className="hidden h-10 w-10 items-center justify-center rounded-full border border-brand-200 bg-brand-50 font-bold text-brand-800 sm:flex"
                title={user?.name || 'User'}
              >
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>

              {/* Mobile menu button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((open) => !open)}
                aria-label={
                  mobileMenuOpen
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
                }
                aria-expanded={mobileMenuOpen}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-200 text-brand-900 transition hover:bg-brand-50 md:hidden"
              >
                {mobileMenuOpen ? (
                  <span className="text-2xl leading-none">×</span>
                ) : (
                  <span className="text-xl leading-none">☰</span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="absolute left-0 right-0 z-30 border-b border-brand-700 bg-brand-900 px-5 py-6 text-white shadow-xl md:hidden">

            <div className="mb-5">
              <p className="mb-4 text-xs font-bold uppercase tracking-widest text-green-300">
                Workspace
              </p>

              <nav className="space-y-2">
                {renderNavigation(true)}
              </nav>
            </div>

            <div className="border-t border-white/10 pt-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-green-300">
                Account
              </p>

              {renderAccount()}

              <div className="mt-3">
                {renderLogoutButton()}
              </div>
            </div>
          </div>
        )}

        {/* Page content */}
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
          {children}
        </main>
      </div>

      {/* GreenLink AI Assistant */}
      <GreenLink />
    </div>
  )
}

export default DashboardLayout
