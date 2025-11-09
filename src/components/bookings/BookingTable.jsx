import { useState } from 'react'
import PropTypes from 'prop-types'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'

const headers = [
  { key: 'serviceName', label: 'Service Name' },
  { key: 'customerName', label: 'Customer Name' },
  { key: 'scheduledDate', label: 'Date' },
  { key: 'timeRange', label: 'Time' },
]

const formatDate = (value) => {
  if (!value) return '—'
  try {
    return format(new Date(value), 'dd/MM/yyyy')
  } catch (error) {
    return '—'
  }
}

const BookingTable = ({ bookings, onStatusChange, onDelete }) => {
  const [openRow, setOpenRow] = useState(null)

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 md:block">
        <table className="hidden min-w-full divide-y divide-slate-200 md:table">
          <thead className="bg-slate-50">
            <tr>
              <th className="w-12 px-6 py-4">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-indigo-500 focus:ring-indigo-200"
                  disabled
                />
              </th>
              {headers.map((header) => (
                <th
                  key={header.key}
                  className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  {header.label}
                </th>
              ))}
              <th className="w-24 px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
            {bookings.map((booking) => (
              <tr key={booking.id} className="hover:bg-indigo-50/30">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-slate-300 text-indigo-500 focus:ring-indigo-200"
                  />
                </td>
                <td className="px-6 py-4 font-semibold text-slate-800">
                  {booking.serviceName}
                </td>
                <td className="px-6 py-4">{booking.customerName}</td>
                <td className="px-6 py-4">{formatDate(booking.scheduledDate)}</td>
                <td className="px-6 py-4">
                  {booking.startTime && booking.endTime
                    ? `${booking.startTime} - ${booking.endTime}`
                    : '—'}
                </td>
                <td className="relative px-6 py-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-600">
                      {booking.status}
                    </span>
                    <button
                      type="button"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-xl text-slate-500 transition hover:border-indigo-200 hover:text-indigo-500"
                      onClick={() => setOpenRow(openRow === booking.id ? null : booking.id)}
                    >
                      ⋯
                    </button>
                  </div>

                  <AnimatePresence>
                    {openRow === booking.id && (
                      <motion.div
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute right-6 top-[110%] z-10 w-48 rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10"
                        exit={{ opacity: 0, y: 6 }}
                        initial={{ opacity: 0, y: 12 }}
                      >
                        <button
                          type="button"
                          className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                          onClick={() => {
                            onStatusChange(booking, 'accepted')
                            setOpenRow(null)
                          }}
                        >
                          <span className="text-lg">✅</span>
                          Accept
                        </button>
                        <button
                          type="button"
                          className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                          onClick={() => {
                            onStatusChange(booking, 'pending')
                            setOpenRow(null)
                          }}
                        >
                          <span className="text-lg">📝</span>
                          Update
                        </button>
                        <button
                          type="button"
                          className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-500 hover:bg-red-50"
                          onClick={() => {
                            onDelete(booking)
                            setOpenRow(null)
                          }}
                        >
                          <span className="text-lg">🗑️</span>
                          Delete
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </td>
              </tr>
            ))}
            {!bookings.length && (
              <tr>
                <td
                  className="px-6 py-12 text-center text-sm font-medium text-slate-400"
                  colSpan={headers.length + 2}
                >
                  No bookings yet. New bookings will appear here once clients book your services.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-4 text-xs text-slate-500">
          <span>Show rows: 15</span>
          <div className="flex items-center gap-2">
            <button className="h-8 w-8 rounded-full border border-slate-200 text-lg" type="button">
              ‹
            </button>
            <span>1 of 1</span>
            <button className="h-8 w-8 rounded-full border border-slate-200 text-lg" type="button">
              ›
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:hidden">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-lg font-semibold text-slate-900">{booking.serviceName}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {booking.customerName}
                </p>
              </div>
              <span className="self-start rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-600 sm:self-auto">
                {booking.status}
              </span>
            </div>

            <div className="grid gap-3 text-sm text-slate-500">
              <div className="flex justify-between gap-4">
                <span className="font-semibold text-slate-400">Date</span>
                <span>{formatDate(booking.scheduledDate)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="font-semibold text-slate-400">Time</span>
                <span>
                  {booking.startTime && booking.endTime
                    ? `${booking.startTime} - ${booking.endTime}`
                    : '—'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="flex-1 min-w-[140px] rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600"
                onClick={() => onStatusChange(booking, 'accepted')}
              >
                Mark accepted
              </button>
              <button
                type="button"
                className="flex-1 min-w-[140px] rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600"
                onClick={() => onStatusChange(booking, 'pending')}
              >
                Set pending
              </button>
              <button
                type="button"
                className="flex-1 min-w-[140px] rounded-2xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                onClick={() => onDelete(booking)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {!bookings.length && (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white/80 px-6 py-12 text-center text-sm font-medium text-slate-400">
            No bookings yet. New bookings will appear here once clients book your services.
          </div>
        )}
      </div>
    </div>
  )
}

BookingTable.propTypes = {
  bookings: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      serviceName: PropTypes.string,
      customerName: PropTypes.string,
      scheduledDate: PropTypes.string,
      startTime: PropTypes.string,
      endTime: PropTypes.string,
      status: PropTypes.string,
    }),
  ).isRequired,
  onStatusChange: PropTypes.func,
  onDelete: PropTypes.func,
}

BookingTable.defaultProps = {
  onStatusChange: () => {},
  onDelete: () => {},
}

export default BookingTable

