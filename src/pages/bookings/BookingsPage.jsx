import { useEffect, useState } from 'react'
import { motion as Motion, AnimatePresence } from 'framer-motion'
import BookingTable from '../../components/bookings/BookingTable.jsx'
import { fetchBookings, updateBooking, deleteBooking } from '../../lib/apiClient'

const statusFilters = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'accepted', label: 'Accepted' },
  { id: 'declined', label: 'Declined' },
]

const BookingsPage = () => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [refreshKey, setRefreshKey] = useState(0)

  const loadBookings = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetchBookings({
        search,
        status: status === 'all' ? undefined : status,
      })
      setBookings(response.data)
    } catch (err) {
      setError(err.message || 'Failed to load bookings.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      loadBookings()
    }, 250)
    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, status, refreshKey])

  const handleStatusChange = async (booking, nextStatus) => {
    try {
      await updateBooking(booking.id, { status: nextStatus })
      setRefreshKey((key) => key + 1)
    } catch (err) {
      setError(err.message || 'Unable to update booking.')
    }
  }

  const handleDelete = async (booking) => {
    const confirmDelete = window.confirm(
      `Delete booking for ${booking.customerName}? This action cannot be undone.`,
    )
    if (!confirmDelete) return
    try {
      await deleteBooking(booking.id)
      setRefreshKey((key) => key + 1)
    } catch (err) {
      setError(err.message || 'Unable to delete booking.')
    }
  }

  return (
    <div className="space-y-6 px-4 pb-8 sm:px-6 lg:px-0">
      <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white px-5 py-6 shadow-xl shadow-slate-900/5 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-400">
            Booking
          </p>
          <h2 className="text-xl font-semibold text-slate-900">
            Upcoming service schedule
          </h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex h-11 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200">
            <span className="text-lg text-slate-400">🔍</span>
            <input
              type="search"
              placeholder="Search bookings"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full border-none bg-transparent text-sm font-medium text-slate-600 outline-none sm:w-52 md:w-64"
            />
          </div>
          <div className="flex rounded-2xl border border-slate-200 bg-white p-1 shadow-sm">
            {statusFilters.map((filter) => {
              const isActive = status === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setStatus(filter.id)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    isActive
                      ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                      : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={() => setRefreshKey((key) => key + 1)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600"
          >
            Refresh
          </button>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <Motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: -8 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
          >
            {error}
          </Motion.div>
        )}
      </AnimatePresence>

      {loading ? (
        <div className="flex h-72 items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-inner">
          <Motion.div
            animate={{ rotate: 360 }}
            className="h-10 w-10 rounded-full border-4 border-indigo-200 border-t-indigo-500"
            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      ) : (
        <BookingTable
          bookings={bookings}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}
    </div>
  )
}

export default BookingsPage

