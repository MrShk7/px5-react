import { useState } from 'react'
import PropTypes from 'prop-types'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'

const tableHeaders = [
  { key: 'title', label: 'Service Name' },
  { key: 'category', label: 'Category' },
  { key: 'price', label: 'Price ($)' },
  { key: 'startDate', label: 'Start Date' },
  { key: 'endDate', label: 'End Date' },
]

const formatDate = (value) => {
  if (!value) return '—'
  try {
    return format(new Date(value), 'dd/MM/yyyy')
  } catch (error) {
    return '—'
  }
}

const formatPrice = (price) => {
  if (!price) return '$0.00'
  const amount = Number(price.amount ?? price)
  const currency = price.currency || 'USD'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(amount)
}

const ServiceTable = ({ services, onToggle, onEdit, onDelete }) => {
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
              {tableHeaders.map((header) => (
                <th
                  key={header.key}
                  className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  {header.label}
                </th>
              ))}
              <th className="w-20 px-6 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
            {services.map((service) => {
              const isOpen = openRow === service.id
              return (
                <tr key={service.id} className="hover:bg-indigo-50/30">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-300 text-indigo-500 focus:ring-indigo-200"
                    />
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-800">
                    {service.title}
                  </td>
                  <td className="px-6 py-4">{service.category || '—'}</td>
                  <td className="px-6 py-4">{formatPrice(service.price)}</td>
                  <td className="px-6 py-4">{formatDate(service.startDate)}</td>
                  <td className="px-6 py-4">{formatDate(service.endDate)}</td>
                  <td className="relative px-6 py-4 text-right">
                    <button
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-xl text-slate-500 transition hover:border-indigo-200 hover:text-indigo-500"
                      onClick={() => setOpenRow(isOpen ? null : service.id)}
                      type="button"
                    >
                      ⋯
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute right-6 top-[110%] z-10 w-44 rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10"
                          exit={{ opacity: 0, y: 6 }}
                          initial={{ opacity: 0, y: 12 }}
                        >
                          <button
                            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                            onClick={() => {
                              onToggle(service)
                              setOpenRow(null)
                            }}
                            type="button"
                          >
                            <span className="text-lg">
                              {service.isActive ? '✅' : '🟦'}
                            </span>
                            {service.isActive ? 'Active' : 'Mark active'}
                          </button>
                          <button
                            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                            onClick={() => {
                              onEdit(service)
                              setOpenRow(null)
                            }}
                            type="button"
                          >
                            <span className="text-lg">✏️</span>Edit
                          </button>
                          <button
                            className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-500 hover:bg-red-50"
                            onClick={() => {
                              onDelete(service)
                              setOpenRow(null)
                            }}
                            type="button"
                          >
                            <span className="text-lg">🗑️</span>Delete
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </td>
                </tr>
              )
            })}
            {!services.length && (
              <tr>
                <td
                  className="px-6 py-12 text-center text-sm font-medium text-slate-400"
                  colSpan={tableHeaders.length + 2}
                >
                  No services found. Create your first service to get started!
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
        {services.map((service) => (
          <div
            key={service.id}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-lg font-semibold text-slate-900">{service.title}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  {service.category || 'Uncategorized'}
                </p>
              </div>
              <span className={`self-start rounded-full px-3 py-1 text-xs font-semibold ${service.isActive ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                {service.isActive ? 'Active' : 'Draft'}
              </span>
            </div>

            <div className="grid gap-3 text-sm text-slate-500">
              <div className="flex justify-between gap-4">
                <span className="font-semibold text-slate-400">Price</span>
                <span className="font-semibold text-indigo-600">{formatPrice(service.price)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="font-semibold text-slate-400">Start</span>
                <span>{formatDate(service.startDate)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="font-semibold text-slate-400">End</span>
                <span>{formatDate(service.endDate)}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="flex-1 min-w-[140px] rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600"
                onClick={() => onToggle(service)}
              >
                {service.isActive ? 'Deactivate' : 'Mark active'}
              </button>
              <button
                type="button"
                className="flex-1 min-w-[140px] rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:text-indigo-600"
                onClick={() => onEdit(service)}
              >
                Edit
              </button>
              <button
                type="button"
                className="flex-1 min-w-[140px] rounded-2xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50"
                onClick={() => onDelete(service)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {!services.length && (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white/80 px-6 py-12 text-center text-sm font-medium text-slate-400">
            No services found. Create your first service to get started!
          </div>
        )}
      </div>
    </div>
  )
}

ServiceTable.propTypes = {
  services: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      category: PropTypes.string,
      price: PropTypes.oneOfType([
        PropTypes.shape({
          amount: PropTypes.number,
          currency: PropTypes.string,
        }),
        PropTypes.number,
      ]),
      startDate: PropTypes.string,
      endDate: PropTypes.string,
      isActive: PropTypes.bool,
    }),
  ).isRequired,
  onToggle: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
}

export default ServiceTable

