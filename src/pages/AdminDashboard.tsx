
import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import { getToken } from '../utils/auth'

interface PlatformStats {
  totalUsers: number
  totalDonations: number
  totalDonors: number
  totalRecipients: number
  totalVolunteers: number
  totalAdmins: number
  availableDonations: number
  acceptedDonations: number
  pickedUpDonations: number
  completedDonations: number
}

interface PlatformUser {
  id: number
  name: string
  email: string
  role: string
  isActive: boolean
  createdAt: string
}

function AdminDashboard() {
  const [stats, setStats] = useState<PlatformStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [users, setUsers] = useState<PlatformUser[]>([])
  const [usersLoading, setUsersLoading] = useState(true)
  const [usersError, setUsersError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('all')
  const [sortOrder, setSortOrder] = useState('newest')

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/admin/stats', {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load dashboard statistics.')
        }

        setStats(data.stats)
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

    fetchStats()
  }, [])

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/admin/users', {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load registered users.')
        }

        setUsers(data.users)
      } catch (err) {
        setUsersError(
          err instanceof Error
            ? err.message
            : 'Unable to retrieve registered users.'
        )
      } finally {
        setUsersLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const handleToggleUserStatus = async (
    userId: number,
    currentStatus: boolean
  ) => {
    const action = currentStatus ? 'deactivate' : 'activate'

    const confirmed = window.confirm(
      `Are you sure you want to ${action} this user account?`
    )

    if (!confirmed) return

    try {
      const token = getToken()

      const response = await fetch(
        `http://localhost:5000/api/admin/users/${userId}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            isActive: !currentStatus,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update user status.')
      }

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user.id === userId
            ? { ...user, isActive: data.user.isActive }
            : user
        )
      )

      alert(data.message)
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : 'Something went wrong while updating the account.'
      )
    }
  }

  const filteredUsers = users
    .filter((user) => {
      const search = searchTerm.toLowerCase()

      const matchesSearch =
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search)

      const matchesRole =
        selectedRole === 'all' || user.role === selectedRole

      return matchesSearch && matchesRole
    })
    .sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime()
      const dateB = new Date(b.createdAt).getTime()

      return sortOrder === 'newest'
        ? dateB - dateA
        : dateA - dateB
    })

  const summaryCards = [
    {
      title: 'Registered Users',
      value: stats?.totalUsers ?? 0,
      icon: '👥',
      description: 'All platform accounts',
    },
    {
      title: 'Total Donations',
      value: stats?.totalDonations ?? 0,
      icon: '📦',
      description: 'Food donations created',
    },
    {
      title: 'Donors',
      value: stats?.totalDonors ?? 0,
      icon: '🏪',
      description: 'Food contributors',
    },
    {
      title: 'Recipient Organizations',
      value: stats?.totalRecipients ?? 0,
      icon: '🤝',
      description: 'Community organizations',
    },
    {
      title: 'Volunteers',
      value: stats?.totalVolunteers ?? 0,
      icon: '🚚',
      description: 'Pickup volunteers',
    },
    {
      title: 'Pending Verifications',
      value: 0,
      icon: '📋',
      description: 'Verification feature not yet active',
    },
  ]

  const donationStatuses = [
    {
      title: 'Available',
      value: stats?.availableDonations ?? 0,
      color: 'text-brand-700',
      background: 'bg-brand-50',
      dot: 'bg-brand-500',
    },
    {
      title: 'Accepted',
      value: stats?.acceptedDonations ?? 0,
      color: 'text-blue-700',
      background: 'bg-blue-50',
      dot: 'bg-blue-500',
    },
    {
      title: 'Picked Up',
      value: stats?.pickedUpDonations ?? 0,
      color: 'text-amber-700',
      background: 'bg-amber-50',
      dot: 'bg-amber-500',
    },
    {
      title: 'Completed',
      value: stats?.completedDonations ?? 0,
      color: 'text-emerald-700',
      background: 'bg-emerald-50',
      dot: 'bg-emerald-500',
    },
  ]

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="space-y-8">

        {/* Welcome Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-8 text-white shadow-sm md:px-9 md:py-10">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-200">
              Platform Administration
            </p>

            <h1 className="text-2xl font-bold leading-tight md:text-3xl">
              Welcome back, Administrator!
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-brand-100 md:text-base">
              Oversee your food rescue network, monitor platform activity,
              and help keep surplus food moving to the communities that need it.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a
                href="#platform-overview"
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
              >
                Platform Overview
              </a>

              <a
                href="#user-management"
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white"
              >
                User Management
              </a>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-8 h-48 w-48 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-brand-700/50 blur-2xl" />
        </section>

        {/* Error Message */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Platform Statistics */}
        <section id="platform-overview" className="scroll-mt-6">
          <div className="mb-5">
            <p className="text-sm font-medium text-brand-600">
              At a glance
            </p>
            <h2 className="mt-1 text-xl font-bold text-ink md:text-2xl">
              Platform Overview
            </h2>
            <p className="mt-1 text-sm text-muted">
              A snapshot of activity across CivicFoodRescue.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {summaryCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-brand-100/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-muted">
                      {card.title}
                    </p>

                    <p className="mt-3 text-3xl font-bold tracking-tight text-ink">
                      {loading ? '...' : card.value}
                    </p>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-2xl">
                    {card.icon}
                  </div>
                </div>

                <p className="mt-4 text-xs text-muted">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Donation Status Overview */}
        <section className="rounded-2xl border border-brand-100/80 bg-white p-5 shadow-sm md:p-7">
          <div className="mb-6">
            <p className="text-sm font-medium text-brand-600">
              Donation activity
            </p>
            <h2 className="mt-1 text-xl font-bold text-ink">
              Donation Status Overview
            </h2>
            <p className="mt-1 text-sm text-muted">
              Track donations as they move through the rescue process.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {donationStatuses.map((status) => (
              <div
                key={status.title}
                className={`rounded-xl ${status.background} p-5`}
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${status.dot}`} />
                  <p className="text-sm font-medium text-muted">
                    {status.title}
                  </p>
                </div>

                <p className={`mt-4 text-3xl font-bold ${status.color}`}>
                  {loading ? '...' : status.value}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Donations
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* User Management */}
        <section
          id="user-management"
          className="scroll-mt-6 overflow-hidden rounded-2xl border border-brand-100/80 bg-white shadow-sm"
        >
          <div className="border-b border-brand-100 px-5 py-6 md:px-7">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-brand-600">
                  Community accounts
                </p>
                <h2 className="mt-1 text-xl font-bold text-ink">
                  User Management
                </h2>
                <p className="mt-1 text-sm text-muted">
                  View and manage registered platform users.
                </p>
              </div>

              <div className="rounded-xl bg-brand-50 px-4 py-2">
                <p className="text-sm font-semibold text-brand-800">
                  {usersLoading ? '...' : `${users.length} users`}
                </p>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="relative md:col-span-1">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
                  ⌕
                </span>

                <input
                  type="text"
                  placeholder="Search name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full rounded-xl border border-brand-100 bg-cream py-3 pl-9 pr-4 text-sm text-ink outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                />
              </div>

              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              >
                <option value="all">All Roles</option>
                <option value="donor">Donors</option>
                <option value="recipient">Recipients</option>
                <option value="volunteer">Volunteers</option>
                <option value="admin">Administrators</option>
              </select>

              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-muted">
                Showing {filteredUsers.length} of {users.length} users
              </p>

              {(searchTerm || selectedRole !== 'all' || sortOrder !== 'newest') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('')
                    setSelectedRole('all')
                    setSortOrder('newest')
                  }}
                  className="text-xs font-semibold text-brand-700 transition hover:text-brand-900"
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>

          <div className="p-5 md:p-7">
            {usersLoading && (
              <div className="py-10 text-center text-sm text-muted">
                Loading registered users...
              </div>
            )}

            {usersError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {usersError}
              </div>
            )}

            {!usersLoading && !usersError && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-760px border-collapse text-left">
                  <thead>
                    <tr className="border-b border-brand-100 text-xs uppercase tracking-wider text-muted">
                      <th className="px-4 py-4 font-semibold">User</th>
                      <th className="px-4 py-4 font-semibold">Role</th>
                      <th className="px-4 py-4 font-semibold">Registered</th>
                      <th className="px-4 py-4 font-semibold">Status</th>
                      <th className="px-4 py-4 font-semibold">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr
                        key={user.id}
                        className="border-b border-brand-50 transition hover:bg-cream/70"
                      >
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold uppercase text-brand-800">
                              {user.name.charAt(0)}
                            </div>

                            <div>
                              <p className="font-semibold text-ink">
                                {user.name}
                              </p>
                              <p className="mt-0.5 text-xs text-muted">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span className="inline-flex rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold capitalize text-brand-800">
                            {user.role}
                          </span>
                        </td>

                        <td className="px-4 py-4 text-sm text-muted">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                              user.isActive
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-red-50 text-red-700'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                user.isActive
                                  ? 'bg-emerald-500'
                                  : 'bg-red-500'
                              }`}
                            />
                            {user.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          {user.role === 'admin' ? (
                            <span className="text-xs font-medium text-muted">
                              Protected
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleUserStatus(user.id, user.isActive)
                              }
                              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                                user.isActive
                                  ? 'border border-red-200 bg-white text-red-600 hover:bg-red-50'
                                  : 'border border-brand-200 bg-brand-600 text-white hover:bg-brand-700'
                              }`}
                            >
                              {user.isActive ? 'Deactivate' : 'Activate'}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}

                    {filteredUsers.length === 0 && (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-4 py-12 text-center"
                        >
                          <div className="text-3xl">🔎</div>
                          <p className="mt-3 font-semibold text-ink">
                            No users found
                          </p>
                          <p className="mt-1 text-sm text-muted">
                            Try changing your search or filter settings.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </DashboardLayout>
  )
}

export default AdminDashboard
