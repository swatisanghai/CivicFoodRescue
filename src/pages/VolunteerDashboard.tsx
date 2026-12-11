
import { useCallback, useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import Button from '../components/Button'
import Card from '../components/Card'
import { getToken } from '../utils/auth'

interface Pickup {
  id: number
  foodName: string
  category: string
  description: string | null
  quantity: number
  quantityUnit: string
  pickupDeadline: string
  storageInstructions: string | null
  allergenInformation: string | null
  status: string
  donor: {
    name: string
  }
  recipient: {
    name: string
  } | null
}

function VolunteerDashboard() {
  const [pickups, setPickups] = useState<Pickup[]>([])
  const [assignedPickups, setAssignedPickups] = useState<Pickup[]>([])
  const [loading, setLoading] = useState(true)
  const [acceptingId, setAcceptingId] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const fetchPickups = useCallback(async () => {
    try {
      const token = getToken()

      const [availableResponse, assignedResponse] = await Promise.all([
        fetch('http://localhost:5000/api/volunteers/available-pickups', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
        fetch('http://localhost:5000/api/volunteers/my-assigned-pickups', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
      ])

      const availableData = await availableResponse.json()
      const assignedData = await assignedResponse.json()

      if (!availableResponse.ok) {
        throw new Error(
          availableData.message || 'Unable to load available pickups.'
        )
      }

      if (!assignedResponse.ok) {
        throw new Error(
          assignedData.message || 'Unable to load assigned pickups.'
        )
      }

      setPickups(availableData.donations || [])
      setAssignedPickups(assignedData.donations || [])
      setError('')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPickups()
  }, [fetchPickups])

  const handleAcceptPickup = async (pickupId: number) => {
    try {
      setAcceptingId(pickupId)
      setError('')
      setMessage('')

      const token = getToken()

      const response = await fetch(
        `http://localhost:5000/api/volunteers/${pickupId}/accept`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to accept this pickup.')
      }

      setMessage(data.message || 'Pickup assignment accepted successfully.')
      await fetchPickups()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong.'
      )
    } finally {
      setAcceptingId(null)
    }
  }

  const handleMarkPickedUp = async (pickupId: number) => {
    try {
      setAcceptingId(pickupId)
      setError('')
      setMessage('')

      const token = getToken()

      const response = await fetch(
        `http://localhost:5000/api/volunteers/${pickupId}/picked-up`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update pickup status.')
      }

      setMessage(data.message || 'Pickup marked as picked up successfully.')
      await fetchPickups()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong.'
      )
    } finally {
      setAcceptingId(null)
    }
  }

  const completedPickups = assignedPickups.filter(
    pickup => pickup.status === 'completed'
  )

  const activePickups = assignedPickups.filter(
    pickup => pickup.status !== 'completed'
  )

  const filteredPickups = pickups.filter(pickup => {
    const search = searchTerm.trim().toLowerCase()

    return (
      pickup.foodName.toLowerCase().includes(search) ||
      pickup.category.toLowerCase().includes(search) ||
      (pickup.description || '').toLowerCase().includes(search) ||
      pickup.donor.name.toLowerCase().includes(search) ||
      (pickup.recipient?.name || '').toLowerCase().includes(search)
    )
  })

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'bg-blue-100 text-blue-800'
      case 'picked_up':
        return 'bg-amber-100 text-amber-800'
      case 'completed':
        return 'bg-emerald-100 text-emerald-800'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'picked_up':
        return 'Picked Up'
      default:
        return status.charAt(0).toUpperCase() + status.slice(1)
    }
  }

  const PickupCard = ({
    pickup,
    showAcceptButton,
  }: {
    pickup: Pickup
    showAcceptButton: boolean
  }) => (
    <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-200 hover:border-brand-200 hover:shadow-md">
      <div className="p-5 md:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div className="min-w-0">
            <h3 className="text-xl font-bold tracking-tight text-ink">
              {pickup.foodName}
            </h3>

            <span className="mt-2 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              {pickup.category}
            </span>
          </div>

          <span
            className={`inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(pickup.status)}`}
          >
            <span className="mr-2 h-2 w-2 rounded-full bg-current" />
            {getStatusLabel(pickup.status)}
          </span>
        </div>

        {pickup.description && (
          <p className="mt-4 text-sm leading-6 text-muted">
            {pickup.description}
          </p>
        )}

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-brand-50/70 p-4">
            <div className="flex items-center gap-2 text-sm text-muted">
              <span className="text-lg">📦</span>
              <span>Food quantity</span>
            </div>

            <p className="mt-2 text-lg font-bold text-brand-800">
              {pickup.quantity}{' '}
              <span className="text-sm font-medium text-brand-700">
                {pickup.quantityUnit}
              </span>
            </p>
          </div>

          <div className="rounded-xl bg-amber-50/70 p-4">
            <div className="flex items-center gap-2 text-sm text-muted">
              <span className="text-lg">🕒</span>
              <span>Pickup deadline</span>
            </div>

            <p className="mt-2 text-sm font-semibold text-ink">
              {new Date(pickup.pickupDeadline).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-3 rounded-xl border border-gray-100 p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-50">
              🏪
            </div>

            <div className="min-w-0">
              <p className="text-xs text-muted">Pickup from donor</p>
              <p className="wrap-break-word text-sm font-semibold text-ink">
                {pickup.donor.name}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-gray-100 p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50">
              🤝
            </div>

            <div className="min-w-0">
              <p className="text-xs text-muted">Deliver to recipient</p>
              <p className="wrap-break-word text-sm font-semibold text-ink">
                {pickup.recipient?.name || 'Not available'}
              </p>
            </div>
          </div>
        </div>

        {(pickup.storageInstructions || pickup.allergenInformation) && (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {pickup.storageInstructions && (
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
                  Storage instructions
                </p>
                <p className="text-sm leading-5 text-ink">
                  {pickup.storageInstructions}
                </p>
              </div>
            )}

            {pickup.allergenInformation && (
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
                  Allergen information
                </p>
                <p className="text-sm leading-5 text-ink">
                  {pickup.allergenInformation}
                </p>
              </div>
            )}
          </div>
        )}

        {showAcceptButton && (
          <div className="mt-5 border-t border-gray-100 pt-4">
            <Button
              block
              onClick={() => handleAcceptPickup(pickup.id)}
              disabled={acceptingId !== null}
            >
              {acceptingId === pickup.id
                ? 'Accepting Assignment...'
                : 'Accept Pickup Assignment'}
            </Button>
          </div>
        )}

        {!showAcceptButton && pickup.status === 'accepted' && (
          <div className="mt-5 border-t border-gray-100 pt-4">
            <p className="mb-3 text-sm text-muted">
              You have accepted this assignment. Once you collect the food,
              update its status below.
            </p>

            <Button
              block
              onClick={() => handleMarkPickedUp(pickup.id)}
              disabled={acceptingId !== null}
            >
              {acceptingId === pickup.id
                ? 'Updating Pickup...'
                : 'Mark as Picked Up'}
            </Button>
          </div>
        )}

        {!showAcceptButton && pickup.status === 'picked_up' && (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <span className="text-lg">🚚</span>
            <div>
              <p className="text-sm font-semibold text-amber-900">
                Pickup completed
              </p>
              <p className="mt-1 text-sm text-amber-800">
                The food has been collected and is awaiting confirmation
                from the recipient organisation.
              </p>
            </div>
          </div>
        )}

        {!showAcceptButton && pickup.status === 'completed' && (
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <span className="text-lg">✓</span>
            <p className="text-sm font-semibold text-emerald-800">
              Delivery completed successfully
            </p>
          </div>
        )}
      </div>
    </article>
  )

  return (
    <DashboardLayout title="Volunteer Dashboard">
      {/* Welcome banner */}
      <div className="mb-8 overflow-hidden rounded-3xl bg-brand-800 p-7 text-white shadow-sm md:p-9">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold tracking-wide text-green-200">
            VOLUNTEER DELIVERY NETWORK
          </p>

          <h2 className="text-2xl font-bold leading-tight md:text-3xl">
            Every pickup makes a difference.
          </h2>

          <p className="mt-3 text-sm leading-6 text-green-100 md:text-base">
            Help move surplus food from local donors to community
            organisations. Your time and effort help good food reach
            people who need it.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-sm text-green-100">
          <span className="rounded-full border border-white/20 px-3 py-1.5">
            📦 Collect food
          </span>

          <span className="rounded-full border border-white/20 px-3 py-1.5">
            🚚 Coordinate delivery
          </span>

          <span className="rounded-full border border-white/20 px-3 py-1.5">
            ❤️ Reduce food waste
          </span>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card padding="md">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Available Pickups
            </p>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-lg">
              📦
            </div>
          </div>

          <p className="mt-4 text-3xl font-bold tracking-tight text-brand-700">
            {loading ? '—' : pickups.length}
          </p>

          <p className="mt-1 text-xs text-muted">
            Waiting for volunteers
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Active Assignments
            </p>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg">
              🚚
            </div>
          </div>

          <p className="mt-4 text-3xl font-bold tracking-tight text-blue-700">
            {loading ? '—' : activePickups.length}
          </p>

          <p className="mt-1 text-xs text-muted">
            Pickups in progress
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Completed Pickups
            </p>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-lg">
              ✓
            </div>
          </div>

          <p className="mt-4 text-3xl font-bold tracking-tight text-emerald-700">
            {loading ? '—' : completedPickups.length}
          </p>

          <p className="mt-1 text-xs text-muted">
            Successfully delivered
          </p>
        </Card>
      </div>

      {/* Feedback messages */}
      {message && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
        >
          <span className="text-lg">✓</span>
          <p>{message}</p>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <span className="text-lg">!</span>
          <p>{error}</p>
        </div>
      )}

      {/* Available pickup assignments */}
      <section className="mb-10">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-600">
              Find an assignment
            </p>

            <h2 className="text-xl font-bold text-ink">
              Available Pickup Assignments
            </h2>

            <p className="mt-1 text-sm text-muted">
              Browse food collections waiting for a volunteer.
            </p>
          </div>

          <p className="text-sm font-medium text-muted">
            {loading
              ? 'Loading...'
              : `${filteredPickups.length} of ${pickups.length} available`}
          </p>
        </div>

        {!loading && !error && pickups.length > 0 && (
          <div className="relative mb-6 max-w-xl">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-muted">
              🔍
            </span>

            <input
              type="text"
              value={searchTerm}
              onChange={event => setSearchTerm(event.target.value)}
              placeholder="Search food, donor or recipient..."
              aria-label="Search available pickup assignments"
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-12 text-sm text-ink outline-none transition-all placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-sm text-muted hover:bg-gray-100 hover:text-ink"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        )}

        {loading && (
          <Card>
            <p className="text-sm text-muted">
              Finding available pickup assignments...
            </p>
          </Card>
        )}

        {!loading && !error && pickups.length === 0 && (
          <Card padding="lg">
            <div className="py-8 text-center">
              <div className="mb-4 text-4xl">📦</div>

              <h3 className="text-lg font-semibold text-ink">
                No pickups waiting right now
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
                New pickup opportunities will appear here when recipients
                accept food donations. Check back soon.
              </p>
            </div>
          </Card>
        )}

        {!loading &&
          !error &&
          pickups.length > 0 &&
          filteredPickups.length === 0 && (
            <Card padding="lg">
              <div className="py-8 text-center">
                <div className="mb-4 text-4xl">🔎</div>

                <h3 className="text-lg font-semibold text-ink">
                  No matching pickup assignments
                </h3>

                <p className="mt-2 text-sm text-muted">
                  Try a different food name, category, donor or recipient.
                </p>

                <Button
                  variant="outline"
                  className="mt-5"
                  onClick={() => setSearchTerm('')}
                >
                  Clear Search
                </Button>
              </div>
            </Card>
          )}

        {!loading && !error && filteredPickups.length > 0 && (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {filteredPickups.map(pickup => (
              <PickupCard
                key={pickup.id}
                pickup={pickup}
                showAcceptButton={true}
              />
            ))}
          </div>
        )}
      </section>

      {/* Assigned pickups */}
      <section>
        <div className="mb-5">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-600">
            Your delivery activity
          </p>

          <h2 className="text-xl font-bold text-ink">
            My Assigned Pickups
          </h2>

          <p className="mt-1 text-sm text-muted">
            Manage your accepted assignments and follow their progress.
          </p>
        </div>

        {loading && (
          <Card>
            <p className="text-sm text-muted">
              Loading your assigned pickups...
            </p>
          </Card>
        )}

        {!loading && assignedPickups.length === 0 && (
          <Card padding="lg">
            <div className="py-7 text-center">
              <div className="mb-3 text-4xl">🚚</div>

              <h3 className="text-lg font-semibold text-ink">
                No assigned pickups yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                When you accept a pickup assignment, it will appear here
                so you can manage its collection and delivery progress.
              </p>
            </div>
          </Card>
        )}

        {!loading && assignedPickups.length > 0 && (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {assignedPickups.map(pickup => (
              <PickupCard
                key={pickup.id}
                pickup={pickup}
                showAcceptButton={false}
              />
            ))}
          </div>
        )}
      </section>
    </DashboardLayout>
  )
}

export default VolunteerDashboard
