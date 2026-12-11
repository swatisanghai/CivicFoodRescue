
import { useCallback, useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'
import Button from '../components/Button'
import Card from '../components/Card'
import { getToken } from '../utils/auth'

interface Donation {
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
}

function RecipientDashboard() {
  const [donations, setDonations] = useState<Donation[]>([])
  const [acceptedDonations, setAcceptedDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)
  const [acceptingId, setAcceptingId] = useState<number | null>(null)
  const [confirmingId, setConfirmingId] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const fetchDonations = useCallback(async () => {
    try {
      const token = getToken()

      const headers = {
        Authorization: `Bearer ${token}`,
      }

      const [availableResponse, acceptedResponse] = await Promise.all([
        fetch('http://localhost:5000/api/donations/available', { headers }),
        fetch('http://localhost:5000/api/donations/my-accepted-donations', {
          headers,
        }),
      ])

      const availableData = await availableResponse.json()
      const acceptedData = await acceptedResponse.json()

      if (!availableResponse.ok) {
        throw new Error(
          availableData.message || 'Unable to load available donations.'
        )
      }

      if (!acceptedResponse.ok) {
        throw new Error(
          acceptedData.message || 'Unable to load accepted donations.'
        )
      }

      setDonations(availableData.donations || [])
      setAcceptedDonations(acceptedData.donations || [])
      setError('')
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchDonations()
  }, [fetchDonations])

  const handleAcceptDonation = async (donationId: number) => {
    try {
      setAcceptingId(donationId)
      setError('')
      setMessage('')

      const token = getToken()

      const response = await fetch(
        `http://localhost:5000/api/donations/${donationId}/accept`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to accept this donation.')
      }

      setMessage(data.message || 'Donation accepted successfully!')

      await fetchDonations()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong.'
      )
    } finally {
      setAcceptingId(null)
    }
  }

  const handleConfirmReceipt = async (donationId: number) => {
    try {
      setConfirmingId(donationId)
      setError('')
      setMessage('')

      const response = await fetch(
        `http://localhost:5000/api/donations/${donationId}/confirm-received`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to confirm receipt.')
      }

      setMessage(data.message)
      await fetchDonations()
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong.'
      )
    } finally {
      setConfirmingId(null)
    }
  }

  const receivedDonations = acceptedDonations.filter(
    donation => donation.status === 'completed'
  )

  const reservedDonations = acceptedDonations.filter(
    donation => donation.status !== 'completed'
  )

  // Search available donations
  const filteredDonations = donations.filter(donation => {
    const search = searchTerm.trim().toLowerCase()

    return (
      donation.foodName.toLowerCase().includes(search) ||
      donation.category.toLowerCase().includes(search) ||
      (donation.description || '').toLowerCase().includes(search) ||
      donation.donor.name.toLowerCase().includes(search)
    )
  })

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800'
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

  const DonationCard = ({
    donation,
    showAcceptButton,
  }: {
    donation: Donation
    showAcceptButton: boolean
  }) => (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-200 hover:border-brand-200 hover:shadow-md">
      <div className="p-5 md:p-6">
        {/* Food name and status */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div className="min-w-0">
            <h3 className="text-xl font-bold tracking-tight text-ink">
              {donation.foodName}
            </h3>

            <span className="mt-2 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              {donation.category}
            </span>
          </div>

          <span
            className={`inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(donation.status)}`}
          >
            <span className="mr-2 h-2 w-2 rounded-full bg-current" />
            {getStatusLabel(donation.status)}
          </span>
        </div>

        {/* Description */}
        {donation.description && (
          <p className="mt-4 text-sm leading-6 text-muted">
            {donation.description}
          </p>
        )}

        {/* Main donation information */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-brand-50/70 p-4">
            <div className="flex items-center gap-2 text-sm text-muted">
              <span className="text-lg">📦</span>
              <span>Available quantity</span>
            </div>

            <p className="mt-2 text-lg font-bold text-brand-800">
              {donation.quantity}{' '}
              <span className="text-sm font-medium text-brand-700">
                {donation.quantityUnit}
              </span>
            </p>
          </div>

          <div className="rounded-xl bg-amber-50/70 p-4">
            <div className="flex items-center gap-2 text-sm text-muted">
              <span className="text-lg">🕒</span>
              <span>Collection deadline</span>
            </div>

            <p className="mt-2 text-sm font-semibold text-ink">
              {new Date(donation.pickupDeadline).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Donor information */}
        <div className="mt-4 flex items-center gap-3 border-b border-gray-100 pb-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800">
            🏪
          </div>

          <div>
            <p className="text-xs text-muted">Food donated by</p>
            <p className="text-sm font-semibold text-ink">
              {donation.donor.name}
            </p>
          </div>
        </div>

        {/* Storage and allergen information */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
              Storage instructions
            </p>

            <p className="text-sm leading-5 text-ink">
              {donation.storageInstructions || 'Not specified'}
            </p>
          </div>

          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
              Allergen information
            </p>

            <p className="text-sm leading-5 text-ink">
              {donation.allergenInformation || 'Not specified'}
            </p>
          </div>
        </div>

        {/* Actions */}
        {showAcceptButton && (
          <div className="mt-5 border-t border-gray-100 pt-4">
            <Button
              block
              onClick={() => handleAcceptDonation(donation.id)}
              disabled={acceptingId !== null}
            >
              {acceptingId === donation.id
                ? 'Accepting Donation...'
                : 'Accept This Donation'}
            </Button>
          </div>
        )}

        {donation.status === 'picked_up' && (
          <div className="mt-5 border-t border-gray-100 pt-4">
            <p className="mb-3 text-sm text-amber-800">
              Your donation has been picked up. Please confirm once your
              organisation has received it.
            </p>

            <Button
              block
              onClick={() => handleConfirmReceipt(donation.id)}
              disabled={confirmingId !== null}
              variant="secondary"
            >
              {confirmingId === donation.id
                ? 'Confirming Receipt...'
                : 'Confirm Receipt'}
            </Button>
          </div>
        )}
      </div>
    </article>
  )

  return (
    <DashboardLayout title="Recipient Dashboard">
      {/* Welcome Banner */}
      <div className="mb-8 overflow-hidden rounded-3xl bg-brand-800 p-7 text-white shadow-sm md:p-9">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold tracking-wide text-green-200">
            FOOD RESCUE COMMUNITY
          </p>

          <h2 className="text-2xl font-bold leading-tight md:text-3xl">
            Good food. Greater community impact.
          </h2>

          <p className="mt-3 text-sm leading-6 text-green-100 md:text-base">
            Discover surplus food, connect with local donors and help
            bring fresh food to the people who need it.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-sm text-green-100">
          <span className="rounded-full border border-white/20 px-3 py-1.5">
            🥬 Discover food
          </span>

          <span className="rounded-full border border-white/20 px-3 py-1.5">
            🤝 Connect with donors
          </span>

          <span className="rounded-full border border-white/20 px-3 py-1.5">
            ❤️ Support your community
          </span>
        </div>
      </div>

      {/* Dashboard Statistics */}
      <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card padding="md">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Available Donations
            </p>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-lg">
              🥬
            </div>
          </div>

          <p className="mt-4 text-3xl font-bold tracking-tight text-brand-700">
            {loading ? '—' : donations.length}
          </p>

          <p className="mt-1 text-xs text-muted">
            Ready to be reserved
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Reserved Donations
            </p>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg">
              🤝
            </div>
          </div>

          <p className="mt-4 text-3xl font-bold tracking-tight text-blue-700">
            {loading ? '—' : reservedDonations.length}
          </p>

          <p className="mt-1 text-xs text-muted">
            Awaiting collection or receipt
          </p>
        </Card>

        <Card padding="md">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted">
              Received Donations
            </p>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-lg">
              ✓
            </div>
          </div>

          <p className="mt-4 text-3xl font-bold tracking-tight text-emerald-700">
            {loading ? '—' : receivedDonations.length}
          </p>

          <p className="mt-1 text-xs text-muted">
            Successfully received
          </p>
        </Card>
      </div>

      {/* Feedback Messages */}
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

      {/* Available Donations */}
      <section className="mb-10">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-600">
              Explore opportunities
            </p>

            <h2 className="text-xl font-bold text-ink">
              Discover Available Food
            </h2>

            <p className="mt-1 text-sm text-muted">
              Find surplus food donations that your organisation can use.
            </p>
          </div>

          <p className="text-sm font-medium text-muted">
            {loading
              ? 'Loading...'
              : `${filteredDonations.length} of ${donations.length} available`}
          </p>
        </div>

        {/* Search */}
        {!loading && !error && donations.length > 0 && (
          <div className="relative mb-6 max-w-xl">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-muted">
              🔍
            </span>

            <input
              type="text"
              value={searchTerm}
              onChange={event => setSearchTerm(event.target.value)}
              placeholder="Search food, category or donor..."
              aria-label="Search available food donations"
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
              Finding available food donations...
            </p>
          </Card>
        )}

        {!loading && !error && donations.length === 0 && (
          <Card padding="lg">
            <div className="py-8 text-center">
              <div className="mb-4 text-4xl">🥗</div>

              <h3 className="text-lg font-semibold text-ink">
                No available donations right now
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
                New food donations will appear here when local donors
                list their surplus food. Please check again soon.
              </p>
            </div>
          </Card>
        )}

        {!loading &&
          !error &&
          donations.length > 0 &&
          filteredDonations.length === 0 && (
            <Card padding="lg">
              <div className="py-8 text-center">
                <div className="mb-4 text-4xl">🔎</div>

                <h3 className="text-lg font-semibold text-ink">
                  No matching food donations
                </h3>

                <p className="mt-2 text-sm text-muted">
                  Try searching with a different food name, category or donor.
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

        {!loading && !error && filteredDonations.length > 0 && (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {filteredDonations.map(donation => (
              <DonationCard
                key={donation.id}
                donation={donation}
                showAcceptButton={true}
              />
            ))}
          </div>
        )}
      </section>

      {/* My Reserved Donations */}
      <section>
        <div className="mb-5">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-600">
            Your collection activity
          </p>

          <h2 className="text-xl font-bold text-ink">
            My Reserved Donations
          </h2>

          <p className="mt-1 text-sm text-muted">
            Follow the progress of donations accepted by your organisation.
          </p>
        </div>

        {loading && (
          <Card>
            <p className="text-sm text-muted">
              Loading your reserved donations...
            </p>
          </Card>
        )}

        {!loading && acceptedDonations.length === 0 && (
          <Card padding="lg">
            <div className="py-7 text-center">
              <div className="mb-3 text-4xl">📋</div>

              <h3 className="text-lg font-semibold text-ink">
                No reserved donations yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                When you accept a food donation, it will appear here so
                you can track its collection and receipt.
              </p>
            </div>
          </Card>
        )}

        {!loading && acceptedDonations.length > 0 && (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {acceptedDonations.map(donation => (
              <DonationCard
                key={donation.id}
                donation={donation}
                showAcceptButton={false}
              />
            ))}
          </div>
        )}
      </section>
    </DashboardLayout>
  )
}

export default RecipientDashboard
