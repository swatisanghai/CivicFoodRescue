
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import DashboardLayout from '../layouts/DashboardLayout'
import { getToken } from '../utils/auth'

function EditDonation() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [formData, setFormData] = useState({
    foodName: '',
    category: '',
    description: '',
    quantity: '',
    quantityUnit: '',
    preparationDate: '',
    bestBeforeDate: '',
    pickupDeadline: '',
    storageInstructions: '',
    allergenInformation: '',
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const fetchDonation = async () => {
      try {
        const response = await fetch(
          'http://localhost:5000/api/donations/my-donations',
          {
            headers: {
              Authorization: `Bearer ${getToken()}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load donation.')
        }

        const donation = data.donations.find(
          (item: { id: number }) => item.id === Number(id)
        )

        if (!donation) {
          throw new Error('Donation not found.')
        }

        if (donation.status !== 'available') {
          throw new Error('Only available donations can be edited.')
        }

        const toDateInput = (date: string | null) =>
          date ? new Date(date).toISOString().split('T')[0] : ''

        const toDateTimeInput = (date: string) => {
          const value = new Date(date)
          const offset = value.getTimezoneOffset()

          return new Date(value.getTime() - offset * 60000)
            .toISOString()
            .slice(0, 16)
        }

        setFormData({
          foodName: donation.foodName,
          category: donation.category,
          description: donation.description || '',
          quantity: String(donation.quantity),
          quantityUnit: donation.quantityUnit,
          preparationDate: toDateInput(donation.preparationDate),
          bestBeforeDate: toDateInput(donation.bestBeforeDate),
          pickupDeadline: toDateTimeInput(donation.pickupDeadline),
          storageInstructions: donation.storageInstructions || '',
          allergenInformation: donation.allergenInformation || '',
        })
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Something went wrong.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchDonation()
  }, [id])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      const response = await fetch(
        `http://localhost:5000/api/donations/${id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${getToken()}`,
          },
          body: JSON.stringify({
            ...formData,
            quantity: Number(formData.quantity),
            preparationDate: formData.preparationDate || null,
            bestBeforeDate: formData.bestBeforeDate || null,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update donation.')
      }

      setSuccess('Donation updated successfully!')

      setTimeout(() => {
        navigate('/donor')
      }, 2000)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong.'
      )
    } finally {
      setSaving(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-brand-100 bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-gray-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-50'

  const labelClass =
    'mb-2 block text-sm font-semibold text-brand-900'

  if (loading) {
    return (
      <DashboardLayout title="Edit Donation">
        <div className="mx-auto max-w-4xl rounded-2xl border border-brand-100 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3 text-sm font-medium text-muted">
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-200 border-t-brand-700" />
            Loading donation details...
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (error && !formData.foodName) {
    return (
      <DashboardLayout title="Edit Donation">
        <div className="mx-auto max-w-4xl rounded-2xl border border-brand-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>

          <button
            type="button"
            onClick={() => navigate('/donor')}
            className="rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
          >
            Back to Dashboard
          </button>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="Edit Donation">
      <div className="mx-auto max-w-4xl">

        {/* Page introduction */}
        <div className="mb-7">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1.5 text-xs font-semibold text-brand-800">
            <span>✏️</span>
            <span>Keep your donation information up to date</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">
            Edit Food Donation
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">
            Update the details of your available food donation so recipient
            organizations have the latest information.
          </p>
        </div>

        {/* Form card */}
        <div className="overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm">
          <form onSubmit={handleSubmit}>

            {/* Food details */}
            <section className="border-b border-brand-100 p-5 sm:p-7">
              <div className="mb-6 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-xl">
                  🥗
                </div>

                <div>
                  <h3 className="text-lg font-bold text-brand-900">
                    Food Details
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Update the information about your food donation.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label htmlFor="foodName" className={labelClass}>
                    Food Name <span className="text-danger">*</span>
                  </label>

                  <input
                    id="foodName"
                    type="text"
                    name="foodName"
                    value={formData.foodName}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="category" className={labelClass}>
                    Food Category <span className="text-danger">*</span>
                  </label>

                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="">Select a category</option>
                    <option value="Bakery">Bakery</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Dairy">Dairy</option>
                    <option value="Prepared Meals">Prepared Meals</option>
                    <option value="Packaged Food">Packaged Food</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="description" className={labelClass}>
                    Description
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    className={`${inputClass} resize-y`}
                    placeholder="Add details about the food, its condition, or packaging..."
                  />
                </div>
              </div>
            </section>

            {/* Quantity */}
            <section className="border-b border-brand-100 p-5 sm:p-7">
              <div className="mb-6 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-xl">
                  📦
                </div>

                <div>
                  <h3 className="text-lg font-bold text-brand-900">
                    Quantity Available
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Update how much food is available for collection.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="quantity" className={labelClass}>
                    Quantity <span className="text-danger">*</span>
                  </label>

                  <input
                    id="quantity"
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    min="0.01"
                    step="any"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="quantityUnit" className={labelClass}>
                    Quantity Unit <span className="text-danger">*</span>
                  </label>

                  <select
                    id="quantityUnit"
                    name="quantityUnit"
                    value={formData.quantityUnit}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  >
                    <option value="">Select unit</option>
                    <option value="loaves">Loaves</option>
                    <option value="kg">Kilograms (kg)</option>
                    <option value="g">Grams (g)</option>
                    <option value="litres">Litres</option>
                    <option value="packs">Packs</option>
                    <option value="boxes">Boxes</option>
                    <option value="servings">Servings</option>
                    <option value="items">Items</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Dates */}
            <section className="border-b border-brand-100 p-5 sm:p-7">
              <div className="mb-6 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-xl">
                  📅
                </div>

                <div>
                  <h3 className="text-lg font-bold text-brand-900">
                    Important Dates
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Keep preparation, best-before, and collection dates current.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="preparationDate" className={labelClass}>
                    Preparation Date
                  </label>

                  <input
                    id="preparationDate"
                    type="date"
                    name="preparationDate"
                    value={formData.preparationDate}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="bestBeforeDate" className={labelClass}>
                    Best Before Date
                  </label>

                  <input
                    id="bestBeforeDate"
                    type="date"
                    name="bestBeforeDate"
                    value={formData.bestBeforeDate}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="pickupDeadline" className={labelClass}>
                    Pickup Deadline <span className="text-danger">*</span>
                  </label>

                  <input
                    id="pickupDeadline"
                    type="datetime-local"
                    name="pickupDeadline"
                    value={formData.pickupDeadline}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />

                  <p className="mt-2 text-xs text-muted">
                    Enter the latest date and time by which the food must be collected.
                  </p>
                </div>
              </div>
            </section>

            {/* Storage and allergens */}
            <section className="border-b border-brand-100 p-5 sm:p-7">
              <div className="mb-6 flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-xl">
                  🧊
                </div>

                <div>
                  <h3 className="text-lg font-bold text-brand-900">
                    Storage & Food Information
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Update handling and ingredient information.
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label htmlFor="storageInstructions" className={labelClass}>
                    Storage Instructions
                  </label>

                  <textarea
                    id="storageInstructions"
                    name="storageInstructions"
                    value={formData.storageInstructions}
                    onChange={handleChange}
                    rows={2}
                    className={`${inputClass} resize-y`}
                    placeholder="e.g. Keep refrigerated"
                  />
                </div>

                <div>
                  <label htmlFor="allergenInformation" className={labelClass}>
                    Allergen Information
                  </label>

                  <textarea
                    id="allergenInformation"
                    name="allergenInformation"
                    value={formData.allergenInformation}
                    onChange={handleChange}
                    rows={2}
                    className={`${inputClass} resize-y`}
                    placeholder="e.g. Contains wheat, milk, or nuts"
                  />
                </div>
              </div>
            </section>

            {/* Information reminder */}
            <div className="bg-brand-50 px-5 py-4 sm:px-7">
              <div className="flex items-start gap-3">
                <span className="text-lg">ℹ️</span>
                <p className="text-xs leading-5 text-brand-800 sm:text-sm">
                  Please keep food, date, storage, and allergen information
                  accurate so recipient organizations can make informed
                  decisions about the donation.
                </p>
              </div>
            </div>

            {/* Messages */}
            {(error || success) && (
              <div className="px-5 pt-5 sm:px-7">
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
                  >
                    {error}
                  </div>
                )}

                {success && (
                  <div
                    role="status"
                    className="rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm font-medium text-brand-800"
                  >
                    {success}
                  </div>
                )}
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 p-5 sm:flex-row sm:justify-end sm:p-7">
              <button
                type="button"
                onClick={() => navigate('/donor')}
                className="rounded-xl border border-brand-200 bg-white px-6 py-3 text-sm font-semibold text-brand-800 transition hover:bg-brand-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-brand-700 px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>

          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default EditDonation
