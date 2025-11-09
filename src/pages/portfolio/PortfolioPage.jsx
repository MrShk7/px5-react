import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  fetchPortfolio,
  replacePortfolio,
} from '../../lib/apiClient.js'

const PortfolioPage = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState({ message: '', error: '' })

  const loadPortfolio = async () => {
    setLoading(true)
    setStatus({ message: '', error: '' })
    try {
      const response = await fetchPortfolio()
      setItems(response.data || [])
    } catch (error) {
      setStatus({ message: '', error: error.message || 'Failed to load portfolio.' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPortfolio()
  }, [])

  const maxImages = 20
  const remainingSlots = useMemo(() => Math.max(maxImages - items.length, 0), [items.length])

  const handleReplace = async (nextItems) => {
    try {
      const response = await replacePortfolio(nextItems)
      setItems(response.data || [])
      setStatus({ message: 'Portfolio updated successfully.', error: '' })
    } catch (error) {
      setStatus({ message: '', error: error.message || 'Unable to update portfolio.' })
    }
  }

  const handleUpload = (event) => {
    const files = Array.from(event.target.files || [])
    if (!files.length) return

    const limited = files.slice(0, remainingSlots)
    if (!limited.length) {
      setStatus({ message: '', error: 'Portfolio is limited to 20 images.' })
      event.target.value = ''
      return
    }

    const readers = limited.map((file) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve({ url: reader.result, alt: file.name })
        reader.onerror = reject
        reader.readAsDataURL(file)
      }),
    )

    Promise.all(readers)
      .then((newItems) => {
        const next = [...items, ...newItems].slice(0, maxImages)
        return handleReplace(next)
      })
      .finally(() => {
        event.target.value = ''
      })
  }

  const handleRemove = (index) => {
    const next = items.filter((_, idx) => idx !== index)
    handleReplace(next)
  }

  return (
    <div className="flex h-full flex-col gap-6">
      <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white px-6 py-5 shadow-lg shadow-slate-900/10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
            Portfolio
          </p>
          <h1 className="text-2xl font-semibold text-slate-900">Manage gallery</h1>
          <p className="text-sm text-slate-500">
            Upload up to 20 images that showcase your work. Changes sync with the
            public website and onboarding experience.
          </p>
        </div>
        <label className="inline-flex cursor-pointer items-center rounded-2xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400">
          + Upload images
          <input
            type="file"
            accept="image/png,image/jpeg,image/jpg"
            multiple
            className="hidden"
            onChange={handleUpload}
          />
        </label>
      </header>

      {status.message && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
          {status.message}
        </div>
      )}

      {status.error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600">
          {status.error}
        </div>
      )}

      <div className="flex-1 overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/10">
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              className="h-10 w-10 rounded-full border-4 border-indigo-200 border-t-indigo-500"
              transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item, index) => (
              <div
                key={`${item.url}-${index}`}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-lg shadow-slate-900/10"
              >
                <img
                  src={item.url}
                  alt={item.alt || `Portfolio ${index + 1}`}
                  className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-4 py-3 text-xs font-semibold text-white">
                  <span className="truncate">{item.alt || 'Untitled photo'}</span>
                  <button
                    type="button"
                    onClick={() => handleRemove(index)}
                    className="rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold text-white shadow-sm shadow-rose-500/40 transition hover:bg-rose-400"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            {!items.length && !loading && (
              <div className="col-span-full rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 py-16 text-center text-sm font-medium text-slate-500">
                No portfolio images yet. Click “Upload images” to get started.
              </div>
            )}
          </div>
        )}
      </div>

      <p className="text-xs text-slate-400">
        {remainingSlots} slots remaining. Large images are stored inline for quick
        previews—optimise your files before uploading.
      </p>
    </div>
  )
}

export default PortfolioPage
