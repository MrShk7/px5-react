import { useState } from 'react'
import PropTypes from 'prop-types'
import { motion } from 'framer-motion'

const categories = [
  'Wedding',
  'Portrait',
  'Fashion',
  'Travel',
  'Events',
  'Fine Art',
]

const defaultPhoto =
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80'

const ServiceForm = ({ initialValues, onSubmit, onCancel, saving }) => {
  const [values, setValues] = useState(initialValues)

  const handleChange = (field, value) => {
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handlePriceChange = (field, value) => {
    setValues((prev) => ({
      ...prev,
      price: {
        ...prev.price,
        [field]: field === 'amount' ? Number(value) : value,
      },
    }))
  }

  const handlePhotoChange = (index, value) => {
    setValues((prev) => {
      const next = [...prev.photos]
      next[index] = {
        ...next[index],
        url: value,
      }
      return { ...prev, photos: next }
    })
  }

  const addPhotoSlot = () => {
    setValues((prev) => ({
      ...prev,
      photos: [...prev.photos, { url: '', alt: '' }],
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(values)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-10 lg:grid-cols-[1.4fr,1fr]"
    >
      <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5">
        <h2 className="text-lg font-semibold text-slate-900">Service details</h2>

        <div className="grid gap-5">
          <label className="text-sm font-medium text-slate-600">
            <span className="mb-2 block">Service name</span>
            <input
              type="text"
              value={values.title}
              onChange={(event) => handleChange('title', event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="Enter service name"
              required
            />
          </label>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="text-sm font-medium text-slate-600">
              <span className="mb-2 block">Category</span>
              <select
                value={values.category}
                onChange={(event) => handleChange('category', event.target.value)}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              >
                <option value="" disabled>
                  Select
                </option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm font-medium text-slate-600">
              <span className="mb-2 block">Price</span>
              <div className="flex gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200">
                <span className="text-sm text-slate-400">$</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={values.price.amount}
                  onChange={(event) => handlePriceChange('amount', event.target.value)}
                  className="w-full border-none bg-transparent text-sm font-semibold text-slate-700 outline-none"
                  placeholder="0.00"
                />
              </div>
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="text-sm font-medium text-slate-600">
              <span className="mb-2 block">Start date</span>
              <input
                type="date"
                value={values.startDate || ''}
                onChange={(event) => handleChange('startDate', event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </label>
            <label className="text-sm font-medium text-slate-600">
              <span className="mb-2 block">End date</span>
              <input
                type="date"
                value={values.endDate || ''}
                onChange={(event) => handleChange('endDate', event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </label>
          </div>

          <label className="text-sm font-medium text-slate-600">
            <span className="mb-2 block">Address</span>
            <input
              type="text"
              value={values.address}
              onChange={(event) => handleChange('address', event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="Set your location"
            />
          </label>

          <label className="text-sm font-medium text-slate-600">
            <span className="mb-2 block">Payment link</span>
            <input
              type="url"
              value={values.paymentLink}
              onChange={(event) => handleChange('paymentLink', event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="https://"
            />
          </label>

          <label className="text-sm font-medium text-slate-600">
            <span className="mb-2 block">Description</span>
            <textarea
              rows={5}
              value={values.description}
              onChange={(event) => handleChange('description', event.target.value)}
              className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              placeholder="Write here..."
            />
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Photos</h2>
            <button
              type="button"
              onClick={addPhotoSlot}
              className="rounded-full bg-indigo-500 px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-indigo-500/10 transition hover:bg-indigo-400"
            >
              + Add photo
            </button>
          </div>
          <div className="grid gap-3">
            {values.photos.map((photo, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm"
              >
                <img
                  src={photo.url || defaultPhoto}
                  alt={photo.alt || `Service photo ${index + 1}`}
                  className="h-14 w-14 rounded-2xl object-cover"
                />
                <input
                  type="url"
                  placeholder="Paste image URL"
                  value={photo.url}
                  onChange={(event) => handlePhotoChange(index, event.target.value)}
                  className="w-full border-none bg-transparent text-sm font-medium text-slate-600 outline-none"
                />
              </div>
            ))}
            {!values.photos.length && (
              <button
                type="button"
                onClick={addPhotoSlot}
                className="flex items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-sm font-semibold text-slate-500"
              >
                Click to add your first photo
              </button>
            )}
          </div>
          <p className="text-xs text-slate-400">
            Upload JPG or PNG images. We recommend 1200x800px for best results.
          </p>
        </div>

        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: saving ? 1 : 1.01 }}
            whileTap={{ scale: saving ? 1 : 0.99 }}
            type="submit"
            disabled={saving}
            className="flex-1 rounded-2xl bg-indigo-500 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-indigo-300"
          >
            {saving ? 'Saving...' : 'Save'}
          </motion.button>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:border-indigo-200 hover:text-indigo-600"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  )
}

ServiceForm.propTypes = {
  initialValues: PropTypes.shape({
    title: PropTypes.string,
    category: PropTypes.string,
    price: PropTypes.shape({
      amount: PropTypes.number,
      currency: PropTypes.string,
    }),
    startDate: PropTypes.string,
    endDate: PropTypes.string,
    address: PropTypes.string,
    paymentLink: PropTypes.string,
    description: PropTypes.string,
    photos: PropTypes.arrayOf(
      PropTypes.shape({
        url: PropTypes.string,
        alt: PropTypes.string,
      }),
    ),
  }).isRequired,
  onSubmit: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  saving: PropTypes.bool,
}

ServiceForm.defaultProps = {
  saving: false,
}

export default ServiceForm

