
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../layouts/DashboardLayout'
import Button from '../components/Button'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { getToken } from '../utils/auth'

interface Donation {
  id: number
  foodName: string
  category: string
  description?: string | null
  quantity: number
  quantityUnit: string
  preparationDate: string | null
  bestBeforeDate: string | null
  pickupDeadline: string
  storageInstructions: string | null
  allergenInformation: string | null
  status: string
  recipient: {
    name: string
  } | null
}

function DonorDashboard() {
  const navigate = useNavigate()

  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedDonation, setSelectedDonation] =
    useState<Donation | null>(null)

  const [searchTerm, setSearchTerm] = useState('')
  const [openMenuId, setOpenMenuId] = useState<number | null>(null)

  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const token = getToken()

        const response = await fetch(
          'http://localhost:5000/api/donations/my-donations',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load donations.')
        }

        setDonations(data.donations)
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Something went wrong.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchDonations()
  }, [])

  // Close the three-dot menu when clicking outside it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpenMenuId(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Search donations by food name or category
  const filteredDonations = donations.filter(donation => {
    const search = searchTerm.trim().toLowerCase()

    return (
      donation.foodName.toLowerCase().includes(search) ||
      donation.category.toLowerCase().includes(search)
    )
  })

  const totalDonations = donations.length

  const availableDonations = donations.filter(
    donation => donation.status === 'available'
  ).length

  const acceptedDonations = donations.filter(
    donation => donation.status === 'accepted'
  ).length

  const pickedUpDonations = donations.filter(
    donation => donation.status === 'picked_up'
  ).length

  const completedDonations = donations.filter(
    donation => donation.status === 'completed'
  ).length

  const handleDeleteDonation = async (donationId: number) => {
    setOpenMenuId(null)

    const confirmed = window.confirm(
      'Are you sure you want to delete this donation? This action cannot be undone.'
    )

    if (!confirmed) return

    try {
      const token = getToken()

      const response = await fetch(
        `http://localhost:5000/api/donations/${donationId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete donation.')
      }

      setDonations(previous =>
        previous.filter(donation => donation.id !== donationId)
      )

      alert('Donation deleted successfully!')
    } catch (err) {
      alert(
        err instanceof Error
          ? err.message
          : 'Something went wrong while deleting the donation.'
      )
    }
  }

  const statistics = [
    {
      label: 'Total Donations',
      value: totalDonations,
      icon: '📦',
      color: 'bg-brand-50 text-brand-700',
    },
    {
      label: 'Available',
      value: availableDonations,
      icon: '🥬',
      color: 'bg-green-50 text-green-700',
    },
    {
      label: 'Accepted',
      value: acceptedDonations,
      icon: '🤝',
      color: 'bg-blue-50 text-blue-700',
    },
    {
      label: 'Picked Up',
      value: pickedUpDonations,
      icon: '🚚',
      color: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Completed',
      value: completedDonations,
      icon: '✓',
      color: 'bg-emerald-50 text-emerald-700',
    },
  ]

  return (
    <DashboardLayout title="Donor Dashboard">
      {/* Welcome Section */}
      <div className="mb-8 overflow-hidden rounded-3xl bg-brand-800 p-7 text-white shadow-sm md:p-9">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-medium text-green-200">
              YOUR CONTRIBUTION MATTERS
            </p>

            <h2 className="text-2xl font-bold leading-tight md:text-3xl">
              Good food deserves a second chance.
            </h2>

            <p className="mt-3 text-sm leading-6 text-green-100 md:text-base">
              Manage your surplus food donations and help connect good food
              with organizations that need it.
            </p>
          </div>

          <Button
            onClick={() => navigate('/donor/create-donation')}
            variant="outline"
            className="shrink-0 border-white bg-white text-brand-900 hover:bg-brand-50"
          >
            + Create Donation
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {statistics.map(stat => (
          <Card key={stat.label} padding="md">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-muted">
                {stat.label}
              </p>

              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg ${stat.color}`}
              >
                {stat.icon}
              </div>
            </div>

            <p className="mt-4 text-3xl font-bold tracking-tight text-ink">
              {loading ? '—' : stat.value}
            </p>

            <p className="mt-1 text-xs text-muted">
              Donations in this category
            </p>
          </Card>
        ))}
      </div>

      {/* My Donations */}
      <section>
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-ink">
              My Donations
            </h2>

            <p className="mt-1 text-sm text-muted">
              Track and manage your food contributions.
            </p>
          </div>

          <p className="text-sm font-medium text-muted">
            {loading
              ? 'Loading...'
              : `${filteredDonations.length} of ${totalDonations} donations`}
          </p>
        </div>

        {/* Search Bar */}
        {!loading && !error && donations.length > 0 && (
          <div className="mb-6">
            <div className="relative max-w-lg">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-muted">
                🔍
              </span>

              <input
                type="text"
                value={searchTerm}
                onChange={event => setSearchTerm(event.target.value)}
                placeholder="Search by food name or category..."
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
          </div>
        )}

        {loading && (
          <Card>
            <p className="text-sm text-muted">
              Loading your donations...
            </p>
          </Card>
        )}

        {error && (
          <Card>
            <p className="text-sm text-red-600">{error}</p>
          </Card>
        )}

        {!loading && !error && donations.length === 0 && (
          <Card padding="lg">
            <div className="py-8 text-center">
              <div className="mb-4 text-4xl">🥗</div>

              <h3 className="text-lg font-semibold text-ink">
                Your donation journey starts here
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                You haven't created any donations yet. List your surplus
                food and help make a difference in your community.
              </p>

              <Button
                onClick={() => navigate('/donor/create-donation')}
                className="mt-6"
              >
                + Create Your First Donation
              </Button>
            </div>
          </Card>
        )}

        {/* No Search Results */}
        {!loading &&
          !error &&
          donations.length > 0 &&
          filteredDonations.length === 0 && (
            <Card padding="lg">
              <div className="py-8 text-center">
                <div className="mb-4 text-4xl">🔎</div>

                <h3 className="text-lg font-semibold text-ink">
                  No matching donations found
                </h3>

                <p className="mt-2 text-sm text-muted">
                  We couldn't find any donations matching "{searchTerm}".
                  Try another food name or category.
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

        {/* Redesigned Donation Cards */}
        {!loading && !error && filteredDonations.length > 0 && (
          <div className="space-y-4">
            {filteredDonations.map(donation => (
              <Card
                key={donation.id}
                padding="lg"
                className="border border-gray-100 transition-all duration-200 hover:border-brand-200 hover:shadow-md"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
                  {/* Donation Information */}
                  <div className="min-w-0 flex-1">
                    {/* Food Name and Status */}
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-bold tracking-tight text-ink">
                        {donation.foodName}
                      </h3>

                      <Badge
                        status={
                          donation.status as
                            | 'available'
                            | 'accepted'
                            | 'picked_up'
                            | 'completed'
                        }
                      />
                    </div>

                    {/* Category */}
                    <div className="mt-2">
                      <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                        {donation.category}
                      </span>
                    </div>

                    {/* Quantity and Pickup Deadline */}
                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl bg-gray-50 p-3">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">📦</span>
                          <span className="text-xs font-medium uppercase tracking-wide text-muted">
                            Quantity
                          </span>
                        </div>

                        <p className="mt-2 text-base font-bold text-ink">
                          {donation.quantity}{' '}
                          <span className="text-sm font-medium text-muted">
                            {donation.quantityUnit}
                          </span>
                        </p>
                      </div>

                      <div className="rounded-xl bg-amber-50/70 p-3">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">🕒</span>
                          <span className="text-xs font-medium uppercase tracking-wide text-muted">
                            Pickup Deadline
                          </span>
                        </div>

                        <p className="mt-2 text-sm font-semibold text-ink">
                          {new Date(
                            donation.pickupDeadline
                          ).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Recipient Information */}
                    {donation.recipient && (
                      <div className="mt-4 flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-2">
                        <span>🤝</span>

                        <p className="text-sm text-brand-800">
                          Accepted by:{' '}
                          <span className="font-semibold">
                            {donation.recipient.name}
                          </span>
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Donation Actions */}
                  <div className="flex shrink-0 items-center gap-2 lg:justify-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setOpenMenuId(null)
                        setSelectedDonation(donation)
                      }}
                    >
                      View Details
                    </Button>

                    {donation.status === 'available' && (
                      <div
                        ref={openMenuId === donation.id ? menuRef : null}
                        className="relative"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId(
                              openMenuId === donation.id
                                ? null
                                : donation.id
                            )
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-xl text-muted transition-colors hover:bg-gray-100 hover:text-ink"
                          aria-label={`More actions for ${donation.foodName}`}
                          aria-haspopup="true"
                          aria-expanded={openMenuId === donation.id}
                        >
                          ⋮
                        </button>

                        {openMenuId === donation.id && (
                          <div className="absolute right-0 top-full z-20 mt-2 w-44 overflow-hidden rounded-xl border border-gray-100 bg-white py-1 shadow-xl">
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null)
                                navigate(
                                  `/donor/edit-donation/${donation.id}`
                                )
                              }}
                              className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-ink transition-colors hover:bg-brand-50"
                            >
                              <span>✏️</span>
                              Edit Donation
                            </button>

                            <div className="mx-3 border-t border-gray-100" />

                            <button
                              type="button"
                              onClick={() =>
                                handleDeleteDonation(donation.id)
                              }
                              className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                            >
                              <span>🗑️</span>
                              Delete Donation
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Donation Details Modal */}
      {selectedDonation &&
        createPortal(
          <div
            className="fixed inset-0 z-9999 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
            onClick={() => setSelectedDonation(null)}
          >
            <div
              className="relative my-auto max-h-[75vh] w-full max-w-xl shrink-0 overflow-hidden rounded-3xl bg-white shadow-2xl"
              onClick={event => event.stopPropagation()}
            >
              <div className="max-h-[75vh] overflow-y-auto p-6 md:p-8">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-brand-600">
                      DONATION INFORMATION
                    </p>

                    <h2 className="mt-1 text-2xl font-bold text-ink">
                      {selectedDonation.foodName}
                    </h2>
                  </div>

                  <button
                    onClick={() => setSelectedDonation(null)}
                    className="rounded-full px-3 py-1 text-xl text-muted hover:bg-gray-100"
                    aria-label="Close donation details"
                  >
                    ×
                  </button>
                </div>

                <div className="mb-6">
                  <Badge
                    status={
                      selectedDonation.status as
                        | 'available'
                        | 'accepted'
                        | 'picked_up'
                        | 'completed'
                    }
                  />
                </div>

                <div className="divide-y divide-gray-100">
                  {[
                    ['Category', selectedDonation.category],
                    ['Description', selectedDonation.description || 'Not provided'],
                    [
                      'Quantity',
                      `${selectedDonation.quantity} ${selectedDonation.quantityUnit}`,
                    ],
                    [
                      'Preparation Date',
                      selectedDonation.preparationDate
                        ? new Date(
                            selectedDonation.preparationDate
                          ).toLocaleDateString()
                        : 'Not provided',
                    ],
                    [
                      'Best Before Date',
                      selectedDonation.bestBeforeDate
                        ? new Date(
                            selectedDonation.bestBeforeDate
                          ).toLocaleDateString()
                        : 'Not provided',
                    ],
                    [
                      'Pickup Deadline',
                      new Date(
                        selectedDonation.pickupDeadline
                      ).toLocaleString(),
                    ],
                    [
                      'Storage Instructions',
                      selectedDonation.storageInstructions || 'Not provided',
                    ],
                    [
                      'Allergen Information',
                      selectedDonation.allergenInformation || 'Not provided',
                    ],
                    [
                      'Accepted By',
                      selectedDonation.recipient?.name || 'Not yet accepted',
                    ],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between sm:gap-6"
                    >
                      <span className="text-sm font-medium text-muted">
                        {label}
                      </span>

                      <span className="text-sm text-ink sm:max-w-[65%] sm:text-right">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <Button
                  variant="secondary"
                  block
                  className="mt-6"
                  onClick={() => setSelectedDonation(null)}
                >
                  Close Details
                </Button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </DashboardLayout>
  )
}

export default DonorDashboard
